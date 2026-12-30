#include <bits/stdc++.h>
using namespace std;

// What the page must carry. Every name is the one in the statement.
struct Need {
    long long apps, ttl_s, node_rps, max_points, node_price, local_price, budget;
    vector<pair<long long, long long>> items;  // rows of id, rps, hottest first
};

struct Design {
    long long nodes, points, local;
};

struct Result {
    long long busiest;
    optional<long long> worst;  // empty with one node: nobody is left
    long long table, cost;
};

// All are written out below your function.
long long spot(long long x);
long long busiest(const Need& need, const Design& design, int down = -1);  // the reads of the busiest node, with node `down` out
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The design to rent, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    for (long long nodes = 2; nodes <= 12; nodes++) {
        long long left = need.budget - nodes * need.node_price;
        if (left < 0) break;
        // A bigger local layer never makes a node busier, so all the money left goes there.
        long long local = min(20LL, left / (need.apps * need.local_price));
        for (long long points = 1; points <= min(40LL, need.max_points / nodes); points++) {
            Design design{nodes, points, local};
            if (busiest(need, design) * 100 > 70 * need.node_rps) continue;  // the quick look first: most designs end here
            auto held = report(need, design);
            if (all_of(held.begin(), held.end(), [](auto& row) { return row.second; })) return design;
        }
    }
    return nullopt;
}

// ---- The simulator. The judge runs your design in the same one. ----
// The place of number x on the ring, 0 to 10006.
long long spot(long long x) {
    return (x * x * 31 + x * 97 + 13) % 10007;
}

// The reads a second of the busiest node, with node `down` out of the ring (-1: none is out).
long long busiest(const Need& need, const Design& d, int down) {
    map<long long, int> ring;  // place -> node
    for (int node = 0; node < d.nodes; node++) {
        if (node == down) continue;
        for (int point = 0; point < d.points; point++) ring.emplace(spot((node + 1) * 1009 + point * 97), node);  // the smaller node came first
    }
    vector<long long> load(d.nodes);
    long long refresh = (need.apps + need.ttl_s - 1) / need.ttl_s;  // reads a second of an item in the local layer
    int rank = 0;
    for (auto [id, rps] : need.items) {
        auto owner = ring.lower_bound(spot(id));
        if (owner == ring.end()) owner = ring.begin();
        load[owner->second] += rank++ < d.local ? min(rps, refresh) : rps;
    }
    return *max_element(load.begin(), load.end());
}

// The busiest node on a normal evening, and the busiest one after the worst single failure.
Result simulate(const Need& need, const Design& d) {
    optional<long long> worst;
    if (d.nodes > 1) {
        worst = 0;
        for (int down = 0; down < d.nodes; down++) worst = max(*worst, busiest(need, d, down));
    }
    return {busiest(need, d), worst, d.nodes * d.points, d.nodes * need.node_price + need.apps * d.local * need.local_price};
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.nodes < 1 || d.nodes > 12 || d.points < 1 || d.points > 40 || d.local < 0 || d.local > 20) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"load", m.busiest * 100 <= 70 * need.node_rps},
        {"one_down", m.worst && *m.worst * 100 <= 95 * need.node_rps},
        {"table", m.table <= need.max_points},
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
    Need n{j.num("apps"), j.num("ttl_s"), j.num("node_rps"), j.num("max_points"), j.num("node_price"), j.num("local_price"), j.num("budget"), {}};
    for (const Json& row : j.list("items")) n.items.push_back({row.at(0).num(), row.at(1).num()});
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
        cout << "{\"nodes\": " << d->nodes << ", \"points\": " << d->points << ", \"local\": " << d->local << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
