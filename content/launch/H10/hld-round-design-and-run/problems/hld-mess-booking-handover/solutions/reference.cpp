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

struct Design {
    long long servers, pool, cache_s, replicas, cores;
};

// The rush, the limits and the old design. Every name is the one in the statement.
struct Need {
    long long views, bookings, server_rps, pages, fresh_s, read_ms, write_ms, core_conns, server_price, core_price, budget;
    Design design;  // as handed over
};

struct Result {
    Frac server_busy, pool_busy, db_busy;
    long long open, allowed, cost, changes;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// a / b rounded up.
long long up(long long a, long long b) { return (a + b - 1) / b; }

// The whole new design, or nullopt when no change of at most three numbers holds every need.
optional<Design> mend(const Need& need) {
    const Design& old = need.design;
    optional<Design> best;
    long long price = need.budget + 1;
    long long booking_work = need.bookings * need.write_ms;
    for (long long servers = up((need.views + need.bookings) * 100, 75 * need.server_rps); servers <= 60; servers++) {
        for (long long cache : {old.cache_s, need.fresh_s}) {
            // page reads a second, as the fraction reads / per
            bool cached = cache > 0 && servers * need.pages < need.views * cache;
            long long reads = cached ? servers * need.pages : need.views, per = cached ? cache : 1;
            for (long long pool : {old.pool, up(booking_work, 800 * servers)}) {
                if (pool > 50 || booking_work > 800 * servers * pool) continue;
                for (long long replicas = 0; replicas <= 8; replicas++) {
                    long long share = per * max(1LL, replicas);
                    long long for_work = up(booking_work * share + reads * need.read_ms, 700 * share);
                    long long enough = max(for_work, up(servers * pool, need.core_conns));
                    for (long long cores : {old.cores, enough}) {
                        if (cores < enough || cores > 64) continue;
                        Design design{servers, pool, cache, replicas, cores};
                        long long cost = servers * need.server_price + (1 + replicas) * cores * cores * need.core_price;
                        if (cost < price && simulate(need, design).changes <= 3) price = cost, best = design;
                    }
                }
            }
        }
    }
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// The minute in which booking opens. The numbers are exact fractions.
Result simulate(const Need& need, const Design& d) {
    Frac reads(need.views);
    if (d.cache_s > 0) reads = min(reads, Frac(d.servers * need.pages, d.cache_s));
    long long booking_work = need.bookings * need.write_ms;
    // the machines with the reads are the busiest: the replicas, or the primary when it is alone
    Frac work = Frac(booking_work) + reads * Frac(need.read_ms) / Frac(max(1LL, d.replicas));
    const Design& old = need.design;
    Result m;
    m.server_busy = Frac(need.views + need.bookings, d.servers * need.server_rps);
    m.open = d.servers * d.pool;
    m.allowed = d.cores * need.core_conns;
    m.pool_busy = Frac(booking_work, 1000 * d.servers * d.pool);
    m.db_busy = work / Frac(1000 * d.cores);
    m.cost = d.servers * need.server_price + (1 + d.replicas) * d.cores * d.cores * need.core_price;
    m.changes = (d.servers != old.servers) + (d.pool != old.pool) + (d.cache_s != old.cache_s) + (d.replicas != old.replicas) + (d.cores != old.cores);
    return m;
}

bool inside(long long x, long long low, long long high) { return low <= x && x <= high; }

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (!inside(d.servers, 1, 60) || !inside(d.pool, 1, 50) || !inside(d.cache_s, 0, need.fresh_s) || !inside(d.replicas, 0, 8) || !inside(d.cores, 1, 64)) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"servers", m.server_busy <= Frac(75, 100)},
        {"connections", m.open <= m.allowed && m.pool_busy <= Frac(80, 100)},
        {"database", m.db_busy <= Frac(70, 100)},
        {"cost", m.cost <= need.budget},
        {"changes", m.changes <= 3},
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
    const Json& d = j.get("design");
    return {j.num("views"), j.num("bookings"), j.num("server_rps"), j.num("pages"), j.num("fresh_s"), j.num("read_ms"), j.num("write_ms"), j.num("core_conns"), j.num("server_price"), j.num("core_price"), j.num("budget"),
            {d.num("servers"), d.num("pool"), d.num("cache_s"), d.num("replicas"), d.num("cores")}};
}

int main() {
    string line;
    getline(cin, line);
    for (int t = stoi(line); t > 0; t--) {
        getline(cin, line);
        Need need = read(Json::read(line));
        optional<Design> d = mend(need);
        if (!d) {
            cout << "null\nno design\n";
            continue;
        }
        cout << "{\"servers\": " << d->servers << ", \"pool\": " << d->pool << ", \"cache_s\": " << d->cache_s
             << ", \"replicas\": " << d->replicas << ", \"cores\": " << d->cores << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
