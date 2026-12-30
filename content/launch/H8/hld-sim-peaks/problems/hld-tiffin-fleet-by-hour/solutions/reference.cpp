#include <bits/stdc++.h>
using namespace std;

// The day and its limits. Every name is the one in the statement.
struct Need {
    vector<long long> orders;  // requests a second in each of the 24 hours
    long long server_rps, delay, most_new, most, price, budget;
};

struct Result {
    vector<long long> ready;
    long long starts = LLONG_MIN, most = 0, cost = 0;
};

// Both are written out below your function.
Result simulate(const Need& need, const vector<long long>& design);
vector<pair<string, bool>> report(const Need& need, const vector<long long>& design);

// The servers of each of the 24 hours, or nullopt when no plan holds every need.
optional<vector<long long>> plan(const Need& need) {
    vector<long long> fleet(24, 1);
    long long full = 70 * need.server_rps;
    for (int h = 0; h < 24; h++) {
        long long wanted = (need.orders[h] * 100 + full - 1) / full;
        for (int back = 0; back <= need.delay; back++) {
            long long& early = fleet[(h - back + 24) % 24];
            early = max(early, wanted);
        }
    }
    for (int step = 47; step >= 0; step--) {
        int h = step % 24;
        fleet[h] = max(fleet[h], fleet[(h + 1) % 24] - need.most_new);
    }
    long long largest = *max_element(fleet.begin(), fleet.end()), all = accumulate(fleet.begin(), fleet.end(), 0LL);
    if (largest > need.most || all * need.price > need.budget) return nullopt;
    return fleet;
}

// ---- The simulator. The judge runs your design in the same one. ----
// A day of the app with this plan. The hour before hour 0 is hour 23.
Result simulate(const Need& need, const vector<long long>& design) {
    Result m;
    for (int h = 0; h < 24; h++) {
        long long ready = design[h];
        for (int back = 1; back <= need.delay; back++) ready = min(ready, design[(h - back + 24) % 24]);
        m.ready.push_back(ready);
        m.starts = max(m.starts, design[h] - design[(h + 23) % 24]);
        m.most = max(m.most, design[h]);
        m.cost += design[h] * need.price;
    }
    return m;
}

// Each need with true when this plan holds it.
vector<pair<string, bool>> report(const Need& need, const vector<long long>& design) {
    if (design.size() != 24 || any_of(design.begin(), design.end(), [](long long n) { return n < 1 || n > 500; })) return {{"design", false}};
    Result m = simulate(need, design);
    bool load = true;
    for (int h = 0; h < 24; h++) load = load && need.orders[h] * 100 <= 70 * m.ready[h] * need.server_rps;
    return {
        {"load", load},
        {"starts", m.starts <= need.most_new},
        {"most", m.most <= need.most},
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
    Need n{{}, j.num("server_rps"), j.num("delay"), j.num("most_new"), j.num("most"), j.num("price"), j.num("budget")};
    for (const Json& orders : j.list("orders")) n.orders.push_back(orders.num());
    return n;
}

int main() {
    string line;
    getline(cin, line);
    for (int t = stoi(line); t > 0; t--) {
        getline(cin, line);
        Need need = read(Json::read(line));
        optional<vector<long long>> fleet = plan(need);
        if (!fleet) {
            cout << "null\nno design\n";
            continue;
        }
        string list, out;
        for (long long n : *fleet) list += (list.empty() ? "" : ", ") + to_string(n);
        for (auto& [name, ok] : report(need, *fleet)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << "[" << list << "]\n" << out << "\n";
    }
}
