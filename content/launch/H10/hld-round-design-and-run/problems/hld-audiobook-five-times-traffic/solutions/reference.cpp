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
    long long chunk_s, edge_gb, servers, shards, file_servers;
};

// The library today and its limits. Every name is the one in the statement.
struct Need {
    long long listeners, kbps, sitting_s, server_rps, save_rps, file_mbps, line_kbps, near_ms, far_ms, start_ms;
    long long server_price, shard_price, file_price, gb_price, fixed, bill;
    vector<pair<long long, long long>> hits;  // rows of gb, percent
    Design today;
};

struct Result {
    Frac server_busy, shard_busy, file_busy, start_ms;
    long long cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

long long up(long long a, long long b) { return (a + b - 1) / b; }

// The new design, or nullopt when no design holds every need.
optional<Design> redesign(const Need& need) {
    long long listeners = 5 * need.listeners;
    optional<Design> best;
    long long price = 2 * need.bill + 1;
    for (long long chunk = 2; chunk <= 30; chunk++) {
        long long servers = up(listeners * 100, chunk * 70 * need.server_rps);
        long long shards = up(listeners * 100, chunk * 70 * need.save_rps);
        for (auto [gb, percent] : need.hits) {
            long long wait = percent * need.near_ms + (100 - percent) * need.far_ms;
            if (1000 * chunk * need.kbps * 100 > (100 * need.start_ms - wait) * need.line_kbps) continue;
            long long kilobits = listeners * need.kbps * (2 * need.sitting_s + chunk) * (100 - percent);
            long long files = up(kilobits, 2 * need.sitting_s * 1000 * 80 * need.file_mbps);
            if (servers > 500 || shards > 200 || files > 500) continue;
            Design design{chunk, gb, servers, shards, files};
            long long cost = simulate(need, design).cost;
            if (cost < price) price = cost, best = design;
        }
    }
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// The library after the growth. The numbers are exact fractions.
Result simulate(const Need& need, const Design& d) {
    long long listeners = 5 * need.listeners, hit = 0;
    for (auto [gb, percent] : need.hits)
        if (gb <= d.edge_gb) hit = max(hit, percent);
    Frac requests(listeners, d.chunk_s);
    Frac mbps = Frac(listeners * need.kbps, 1000) * (Frac(1) + Frac(d.chunk_s, 2 * need.sitting_s));
    Frac wait(hit * need.near_ms + (100 - hit) * need.far_ms, 100);
    Result m;
    m.server_busy = requests / Frac(d.servers * need.server_rps);
    m.shard_busy = requests / Frac(d.shards * need.save_rps);
    m.file_busy = mbps * Frac(100 - hit, 100) / Frac(d.file_servers * need.file_mbps);
    m.start_ms = wait + Frac(1000 * d.chunk_s * need.kbps, need.line_kbps);
    m.cost = need.fixed + d.edge_gb * need.gb_price + d.servers * need.server_price + d.shards * need.shard_price + d.file_servers * need.file_price;
    return m;
}

bool inside(long long x, long long low, long long high) { return low <= x && x <= high; }

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (!inside(d.chunk_s, 2, 30) || !inside(d.edge_gb, 0, 1000) || !inside(d.servers, 1, 500) || !inside(d.shards, 1, 200) || !inside(d.file_servers, 1, 500)) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"servers", m.server_busy <= Frac(70, 100)},
        {"shards", m.shard_busy <= Frac(70, 100)},
        {"files", m.file_busy <= Frac(80, 100)},
        {"start", m.start_ms <= Frac(need.start_ms)},
        {"cost", m.cost <= 2 * need.bill},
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
    const Json& t = j.get("today");
    Need n{j.num("listeners"), j.num("kbps"), j.num("sitting_s"), j.num("server_rps"), j.num("save_rps"), j.num("file_mbps"), j.num("line_kbps"), j.num("near_ms"), j.num("far_ms"), j.num("start_ms"),
           j.num("server_price"), j.num("shard_price"), j.num("file_price"), j.num("gb_price"), j.num("fixed"), j.num("bill"), {},
           {t.num("chunk_s"), t.num("edge_gb"), t.num("servers"), t.num("shards"), t.num("file_servers")}};
    for (const Json& row : j.list("hits")) n.hits.push_back({row.at(0).num(), row.at(1).num()});
    return n;
}

int main() {
    string line;
    getline(cin, line);
    for (int t = stoi(line); t > 0; t--) {
        getline(cin, line);
        Need need = read(Json::read(line));
        optional<Design> d = redesign(need);
        if (!d) {
            cout << "null\nno design\n";
            continue;
        }
        cout << "{\"chunk_s\": " << d->chunk_s << ", \"edge_gb\": " << d->edge_gb << ", \"servers\": " << d->servers
             << ", \"shards\": " << d->shards << ", \"file_servers\": " << d->file_servers << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
