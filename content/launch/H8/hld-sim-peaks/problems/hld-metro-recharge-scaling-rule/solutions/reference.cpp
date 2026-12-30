#include <bits/stdc++.h>
using namespace std;

// The day and its limits. Every name is the one in the statement.
struct Need {
    vector<long long> load;  // requests a second in each slot
    long long server_rps, start, least, most, max_turns, price, budget;
};

struct Design {
    long long up, down, step;
};

struct Result {
    long long overload = 0, turns = 0, cost = 0;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The scaling rule, or nullopt when no rule holds every need.
optional<Design> rule(const Need& need) {
    optional<Design> best;
    long long price = LLONG_MAX;
    for (long long up = 5; up <= 100; up += 5) {
        for (long long down = 0; down < 100; down += 5) {
            for (long long step = 1; step <= 10; step++) {
                Design design{up, down, step};
                Result day = simulate(need, design);
                if (day.overload == 0 && day.turns <= need.max_turns && day.cost < price) price = day.cost, best = design;
            }
        }
    }
    if (price > need.budget) return nullopt;
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// One day under this rule: the slots with overload, the turns and the bill.
Result simulate(const Need& need, const Design& design) {
    Result m;
    long long n = need.start;
    int way = 0;  // of the last change: 1 for an add, -1 for a remove
    for (size_t i = 0; i < need.load.size(); i++) {
        long long load = need.load[i], room = n * need.server_rps, after = n;
        if (load > room) m.overload++;
        m.cost += n * need.price;
        if (i + 1 == need.load.size()) break;
        if (load * 100 > design.up * room) after = min(need.most, n + design.step);
        else if (load * 100 < design.down * room) after = max(need.least, n - design.step);
        if (after != n) {
            int now = after > n ? 1 : -1;
            if (way == -now) m.turns++;
            way = now;
        }
        n = after;
    }
    return m;
}

// Each need with true when this rule holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.up < 5 || d.up > 100 || d.up % 5 || d.down < 0 || d.down > 95 || d.down % 5 || d.step < 1 || d.step > 10) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"overload", m.overload == 0},
        {"turns", m.turns <= need.max_turns},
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
    Need n{{}, j.num("server_rps"), j.num("start"), j.num("least"), j.num("most"), j.num("max_turns"), j.num("price"), j.num("budget")};
    for (const Json& load : j.list("load")) n.load.push_back(load.num());
    return n;
}

int main() {
    string line;
    getline(cin, line);
    for (int t = stoi(line); t > 0; t--) {
        getline(cin, line);
        Need need = read(Json::read(line));
        optional<Design> d = rule(need);
        if (!d) {
            cout << "null\nno design\n";
            continue;
        }
        cout << "{\"up\": " << d->up << ", \"down\": " << d->down << ", \"step\": " << d->step << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
