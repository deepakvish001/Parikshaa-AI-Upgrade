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

struct Part {
    long long hours, reads, writes;  // reads and writes come each second
};

// What the service must carry. Every name is the one in the statement.
struct Need {
    long long server_units, miss_units, shard_rps, shard_gb, link_bytes, keep_days, server_price, gb_price, shard_price, budget;
    vector<Part> day;
    vector<pair<long long, long long>> hits;  // rows of gb, percent
};

struct Design {
    long long servers, cache_gb, shards;
};

struct Result {
    Frac server_busy, shard_busy, disk_full;
    long long cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The design to rent, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    auto up = [](long long a, long long b) { return (a + b - 1) / b; };
    long long links = 0;
    for (auto [hours, reads, writes] : need.day) links += hours * 3600 * writes;
    long long disk = up(links * need.keep_days * need.link_bytes * 100, 75 * need.shard_gb * 1'000'000'000);
    optional<Design> best;
    long long price = LLONG_MAX;
    for (auto [gb, hit] : need.hits) {
        long long units = 0, requests = 0;  // of the worst part, both in hundredths, so that they stay whole
        for (auto [hours, reads, writes] : need.day) {
            long long to_shards = reads * (100 - hit) + 100 * writes;
            requests = max(requests, to_shards);
            units = max(units, reads * hit + to_shards * need.miss_units);
        }
        long long servers = max(1LL, up(units, 70 * need.server_units));
        long long shards = max({1LL, disk, up(requests, 80 * need.shard_rps)});
        if (servers > 200 || shards > 64) continue;
        long long cost = servers * need.server_price + gb * need.gb_price + shards * need.shard_price;
        if (cost < price) price = cost, best = Design{servers, gb, shards};
    }
    if (price > need.budget) return nullopt;
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// How busy each part is at its worst over the day, as exact fractions.
Result simulate(const Need& need, const Design& d) {
    long long hit = 0, links = 0;  // links: the new ones of one day
    for (auto [gb, percent] : need.hits)
        if (gb <= d.cache_gb) hit = max(hit, percent);
    Result m;
    for (auto [hours, reads, writes] : need.day) {
        Frac hits(reads * hit, 100);
        Frac requests = Frac(reads + writes) - hits;
        Frac units = hits + requests * Frac(need.miss_units);
        m.server_busy = max(m.server_busy, units / Frac(d.servers * need.server_units));
        m.shard_busy = max(m.shard_busy, requests / Frac(d.shards * need.shard_rps));
        links += hours * 3600 * writes;
    }
    m.disk_full = Frac(links * need.keep_days * need.link_bytes, d.shards * need.shard_gb * 1'000'000'000);
    m.cost = d.servers * need.server_price + d.cache_gb * need.gb_price + d.shards * need.shard_price;
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.servers < 1 || d.servers > 200 || d.cache_gb < 0 || d.cache_gb > 256 || d.shards < 1 || d.shards > 64) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"servers", m.server_busy <= Frac(70, 100)},
        {"shards", m.shard_busy <= Frac(80, 100)},
        {"disk", m.disk_full <= Frac(75, 100)},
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
    Need n{j.num("server_units"), j.num("miss_units"), j.num("shard_rps"), j.num("shard_gb"), j.num("link_bytes"),
           j.num("keep_days"), j.num("server_price"), j.num("gb_price"), j.num("shard_price"), j.num("budget"), {}, {}};
    for (const Json& row : j.list("day")) n.day.push_back({row.at(0).num(), row.at(1).num(), row.at(2).num()});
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
        cout << "{\"servers\": " << d->servers << ", \"cache_gb\": " << d->cache_gb << ", \"shards\": " << d->shards << "}" << "\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
