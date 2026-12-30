#include <bits/stdc++.h>
using namespace std;

// An exact fraction: Frac(1, 3) + x <= y. Nothing is rounded; top and bottom have room for 38 digits.
struct Frac {
    __int128 top, bottom;

    Frac(__int128 t = 0, __int128 b = 1) : top(t), bottom(b) {
        __int128 x = t < 0 ? -t : t, y = b < 0 ? -b : b;
        while (y != 0) { __int128 r = x % y; x = y; y = r; }
        if (b < 0) x = -x;
        top /= x;
        bottom /= x;
    }

    Frac operator+(const Frac& o) const { return Frac(top * o.bottom + o.top * bottom, bottom * o.bottom); }
    Frac operator-(const Frac& o) const { return Frac(top * o.bottom - o.top * bottom, bottom * o.bottom); }
    Frac operator*(const Frac& o) const { return Frac(Frac(top, o.bottom).top * Frac(o.top, bottom).top, Frac(top, o.bottom).bottom * Frac(o.top, bottom).bottom); }
    Frac operator/(const Frac& o) const { return *this * Frac(o.bottom, o.top); }
    bool operator<(const Frac& o) const { return top * o.bottom < o.top * bottom; }
    bool operator<=(const Frac& o) const { return !(o < *this); }
    bool operator>(const Frac& o) const { return o < *this; }
    bool operator>=(const Frac& o) const { return !(*this < o); }
    bool operator==(const Frac& o) const { return top == o.top && bottom == o.bottom; }
    /** The next whole number up, or this one. */
    long long up() const { return (long long)(top / bottom + (top > 0 && top % bottom != 0 ? 1 : 0)); }
};

// A type of machine: its disk in GB, the writes a second it can take, and its price.
struct Machine {
    long long gb, writes, price;
};

// What the store must carry. Every name is the one in the statement.
struct Need {
    long long gb_now, gb_year, years, writes, big_percent, hot_percent, find_ms, ask_ms, limit_ms, budget;
    vector<Machine> machines;
};

struct Design {
    long long machine, shards;
};

struct Result {
    Frac disk_used, writes_used;
    long long search_ms, cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The design to rent, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    // The fewest shards for a total when a shard has `room` hundredths and the fullest one gets `percent` of a share.
    auto fewest = [](long long total, long long percent, long long room) {
        return total * 100 <= room ? 1 : max(2LL, (total * percent + room - 1) / room);
    };

    long long data = need.gb_now + need.gb_year * need.years;
    optional<Design> best;
    long long cheapest = LLONG_MAX;
    for (long long i = 0; i < (long long)need.machines.size(); i++) {
        auto [gb, writes, price] = need.machines[i];
        long long for_size = fewest(data, need.big_percent, gb * 75);
        long long for_writes = fewest(need.writes, need.hot_percent, writes * 60);
        Design design{i, max(for_size, for_writes)};
        auto held = report(need, design);
        if (!all_of(held.begin(), held.end(), [](auto& row) { return row.second; })) continue;
        if (design.shards * price < cheapest) cheapest = design.shards * price, best = design;
    }
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// The largest and the busiest shard, the owner search and the price. The numbers are exact fractions.
Result simulate(const Need& need, const Design& d) {
    auto [gb, writes, price] = need.machines[d.machine];
    long long big = d.shards > 1 ? need.big_percent : 100, hot = d.shards > 1 ? need.hot_percent : 100;
    long long grown = need.gb_now + need.gb_year * need.years;
    Result m;
    m.disk_used = Frac(grown * big, 100 * d.shards * gb);
    m.writes_used = Frac(need.writes * hot, 100 * d.shards * writes);
    m.search_ms = need.find_ms + need.ask_ms * d.shards;
    m.cost = d.shards * price;
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.machine < 0 || d.machine >= (long long)need.machines.size() || d.shards < 1 || d.shards > 200) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"size", m.disk_used <= Frac(75, 100)},
        {"writes", m.writes_used <= Frac(60, 100)},
        {"search", m.search_ms <= need.limit_ms},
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
    Need n;
    n.gb_now = j.num("gb_now");
    n.gb_year = j.num("gb_year");
    n.years = j.num("years");
    n.writes = j.num("writes");
    n.big_percent = j.num("big_percent");
    n.hot_percent = j.num("hot_percent");
    n.find_ms = j.num("find_ms");
    n.ask_ms = j.num("ask_ms");
    n.limit_ms = j.num("limit_ms");
    n.budget = j.num("budget");
    for (const Json& row : j.list("machines")) n.machines.push_back({row.at(0).num(), row.at(1).num(), row.at(2).num()});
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
        cout << "{\"machine\": " << d->machine << ", \"shards\": " << d->shards << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
