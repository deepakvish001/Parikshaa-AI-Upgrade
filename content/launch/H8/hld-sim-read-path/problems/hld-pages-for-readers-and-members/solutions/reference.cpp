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

// What the site must carry. Every name is the one in the statement, but public is a word of the language: public_.
struct Need {
    long long public_, members, ram_mb, worker_mb, hit_ms, miss_ms, member_ms, member_queries, db_limit, member_limit_ms, server_price, budget;
    vector<pair<long long, long long>> hits;  // rows of mb, percent
};

struct Design {
    long long servers, workers;
};

struct Result {
    long long used_mb;
    Frac busy, queries;
    optional<Frac> member_ms;  // empty when members wait for ever
    long long cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The design to rent, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    Frac most_busy = min(Frac(70, 100), Frac(1) - Frac(need.member_ms, need.member_limit_ms));
    if (most_busy <= Frac(0)) return nullopt;
    optional<Design> best;
    for (long long workers = 1; workers <= min(64LL, need.ram_mb / need.worker_mb); workers++) {
        Result one = simulate(need, {1, workers});
        if (one.queries > Frac(need.db_limit)) continue;
        long long servers = (one.busy / most_busy).up();
        if (!best || servers < best->servers) best = Design{servers, workers};
    }
    if (!best || best->servers > 200 || best->servers * need.server_price > need.budget) return nullopt;
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// One second of the site at its peak. The numbers are exact fractions.
Result simulate(const Need& need, const Design& d) {
    Result m;
    m.used_mb = d.workers * need.worker_mb;
    long long free = max(0LL, need.ram_mb - m.used_mb), best = 0;
    for (auto [mb, percent] : need.hits)
        if (mb <= free) best = max(best, percent);
    Frac hits(need.public_ * best, 100);
    Frac misses = Frac(need.public_) - hits;
    Frac work_ms = hits * Frac(need.hit_ms) + misses * Frac(need.miss_ms) + Frac(need.members * need.member_ms);
    m.busy = work_ms / Frac(d.servers * d.workers * 1000);
    if (m.busy < Frac(1)) m.member_ms = Frac(need.member_ms) / (Frac(1) - m.busy);
    m.queries = misses + Frac(need.members * need.member_queries);
    m.cost = d.servers * need.server_price;
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.servers < 1 || d.servers > 200 || d.workers < 1 || d.workers > 64) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"memory", m.used_mb <= need.ram_mb},
        {"workers", m.busy <= Frac(70, 100)},
        {"database", m.queries <= Frac(need.db_limit)},
        {"member_time", m.member_ms && *m.member_ms <= Frac(need.member_limit_ms)},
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
    n.public_ = j.num("public");
    n.members = j.num("members");
    n.ram_mb = j.num("ram_mb");
    n.worker_mb = j.num("worker_mb");
    n.hit_ms = j.num("hit_ms");
    n.miss_ms = j.num("miss_ms");
    n.member_ms = j.num("member_ms");
    n.member_queries = j.num("member_queries");
    n.db_limit = j.num("db_limit");
    n.member_limit_ms = j.num("member_limit_ms");
    n.server_price = j.num("server_price");
    n.budget = j.num("budget");
    for (const Json& row : j.list("hits")) n.hits.push_back({row.at(0).num(), row.at(1).num()});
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
        cout << "{\"servers\": " << d->servers << ", \"workers\": " << d->workers << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
