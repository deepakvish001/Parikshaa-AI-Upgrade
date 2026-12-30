#include <bits/stdc++.h>
using namespace std;

struct Page {
    long long id, rps, mb;
};

// What the site must carry. Every name is the one in the statement.
struct Need {
    long long node_rps, node_mb, write_ms, fresh_ms, node_price, copy_price, budget;
    vector<Page> pages;  // hottest first
};

struct Design {
    long long nodes, hot, copies;
};

struct Result {
    vector<long long> load, memory;  // of every node
    long long correct_ms, cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The design to rent, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    long long reads = 0, page_count = need.pages.size();
    for (const Page& page : need.pages) reads += page.rps;
    long long most_copies = min(12LL, need.fresh_ms / need.write_ms);
    for (long long nodes = 1; nodes <= 24; nodes++) {
        long long left = need.budget - nodes * need.node_price;
        if (left < 0) break;
        if (reads * 100 > 75 * need.node_rps * nodes) continue;  // too much for so few nodes, however well it is shared
        for (long long copies = 1; copies <= min(nodes, most_copies); copies++) {
            long long most_hot = copies > 1 ? page_count : 0;
            for (long long hot = 0; hot <= most_hot && hot * (copies - 1) * need.copy_price <= left; hot++) {
                Design design{nodes, hot, copies};
                auto held = report(need, design);
                if (all_of(held.begin(), held.end(), [](auto& row) { return row.second; })) return design;
            }
        }
    }
    return nullopt;
}

// ---- The simulator. The judge runs your design in the same one. ----
// The load and the memory of every node at the peak, with this design.
Result simulate(const Need& need, const Design& d) {
    Result m{vector<long long>(d.nodes), vector<long long>(d.nodes), 0, 0};
    for (size_t place = 0; place < need.pages.size(); place++) {
        const Page& page = need.pages[place];
        long long own = (long long)place < d.hot ? d.copies : 1;
        long long share = (page.rps + own - 1) / own;  // rounded up
        for (long long k = 0; k < own; k++) {
            long long node = (page.id + k) % d.nodes;
            m.load[node] += share;
            m.memory[node] += page.mb;
        }
    }
    m.correct_ms = (d.hot > 0 ? d.copies : 1) * need.write_ms;
    m.cost = d.nodes * need.node_price + d.hot * (d.copies - 1) * need.copy_price;
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    long long pages = need.pages.size();
    if (d.nodes < 1 || d.nodes > 24 || d.hot < 0 || d.hot > pages || d.copies < 1 || d.copies > 12 || d.copies > d.nodes) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"load", *max_element(m.load.begin(), m.load.end()) * 100 <= 75 * need.node_rps},
        {"memory", *max_element(m.memory.begin(), m.memory.end()) <= need.node_mb},
        {"fresh", m.correct_ms <= need.fresh_ms},
        {"cost", m.cost <= need.budget},
    };
}

// One line of JSON: need.num("reads"), need.text("name"), need.list("pages"), and page.at(0).num() inside a list.
struct Json {
    char kind = 'n';  // n null, b yes or no, i number, s text, l list, m record
    long long number = 0;
    string words;
    vector<Json> items;
    vector<string> names;

    static Json read(const string& line) {
        size_t i = 0;
        return value(line, i);
    }

    bool isNull() const { return kind == 'n'; }
    bool isText() const { return kind == 's'; }
    long long num() const { return number; }
    const string& text() const { return words; }
    bool yes() const { return number != 0; }
    const vector<Json>& list() const { return items; }
    const Json& at(size_t i) const { return items.at(i); }
    bool has(const string& name) const { return std::find(names.begin(), names.end(), name) != names.end(); }
    const Json& get(const string& name) const { return items.at(std::find(names.begin(), names.end(), name) - names.begin()); }
    long long num(const string& name) const { return get(name).num(); }
    const string& text(const string& name) const { return get(name).text(); }
    const vector<Json>& list(const string& name) const { return get(name).list(); }

private:
    static bool skip(const string& s, size_t& i, char c) {
        while (i < s.size() && s[i] == ' ') i++;
        if (i < s.size() && s[i] == c) { i++; return true; }
        return false;
    }

    static string word(const string& s, size_t& i) {
        string out;
        while (s[i] != '"') {
            if (s[i] == '\\') i++;
            out += s[i++];
        }
        i++;
        return out;
    }

    static Json value(const string& s, size_t& i) {
        Json v;
        if (skip(s, i, '{')) {
            v.kind = 'm';
            while (!skip(s, i, '}')) {
                skip(s, i, ',');
                skip(s, i, '"');
                v.names.push_back(word(s, i));
                skip(s, i, ':');
                v.items.push_back(value(s, i));
            }
        } else if (skip(s, i, '[')) {
            v.kind = 'l';
            while (!skip(s, i, ']')) {
                skip(s, i, ',');
                v.items.push_back(value(s, i));
            }
        } else if (skip(s, i, '"')) {
            v.kind = 's';
            v.words = word(s, i);
        } else {
            size_t from = i;
            while (i < s.size() && string(",]} ").find(s[i]) == string::npos) i++;
            string t = s.substr(from, i - from);
            if (t == "true" || t == "false") {
                v.kind = 'b';
                v.number = t == "true";
            } else if (t != "null") {
                v.kind = 'i';
                v.number = stoll(t);
            }
        }
        return v;
    }
};

Need read(const Json& j) {
    Need n{j.num("node_rps"), j.num("node_mb"), j.num("write_ms"), j.num("fresh_ms"), j.num("node_price"), j.num("copy_price"), j.num("budget"), {}};
    for (const Json& row : j.list("pages")) n.pages.push_back({row.at(0).num(), row.at(1).num(), row.at(2).num()});
    return n;
}

int main() {
    string line;
    getline(cin, line);
    for (int t = stoi(line); t > 0; t--) {
        getline(cin, line);
        Need need = read(Json::read(line));
        optional<Design> d = plan(need);
        if (!d) {
            cout << "null\nno design\n";
            continue;
        }
        cout << "{\"nodes\": " << d->nodes << ", \"hot\": " << d->hot << ", \"copies\": " << d->copies << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
