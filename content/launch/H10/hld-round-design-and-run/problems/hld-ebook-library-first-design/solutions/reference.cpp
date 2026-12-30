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

// What the library must carry. Every name is the one in the statement.
struct Need {
    long long searches, opens, server_rps, books, book_mb, disk_gb, link_mbps, server_price, gb_price, file_price, budget;
    vector<pair<long long, long long>> hits;  // rows of gb, percent
};

struct Design {
    long long servers, cache_gb, file_servers;
};

struct Result {
    optional<Frac> server_busy, link_busy;  // empty when nobody is left
    Frac disk_busy;
    long long cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

long long up(long long a, long long b) { return (a + b - 1) / b; }

// The design to rent, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    long long servers = 1 + up((need.searches + need.opens) * 100, 75 * need.server_rps);
    long long for_disk = up(2 * need.books * need.book_mb, need.disk_gb * 1000);
    optional<Design> best;
    long long price = need.budget + 1;
    for (auto [gb, percent] : need.hits) {
        long long megabits = need.opens * (100 - percent) * need.book_mb * 8;  // times 100
        long long files = max(for_disk, 1 + up(megabits, 70 * need.link_mbps));
        if (servers > 100 || files > 200) continue;
        Design design{servers, gb, files};
        long long cost = simulate(need, design).cost;
        if (cost < price) price = cost, best = design;
    }
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// The peak, with one app server and one file server down. The numbers are exact fractions.
Result simulate(const Need& need, const Design& d) {
    long long hit = 0;
    for (auto [gb, percent] : need.hits)
        if (gb <= d.cache_gb) hit = max(hit, percent);
    Frac mbps(need.opens * (100 - hit) * need.book_mb * 8, 100);
    Result m;
    if (d.servers > 1) m.server_busy = Frac(need.searches + need.opens, (d.servers - 1) * need.server_rps);
    if (d.file_servers > 1) m.link_busy = mbps / Frac((d.file_servers - 1) * need.link_mbps);
    m.disk_busy = Frac(2 * need.books * need.book_mb, d.file_servers * need.disk_gb * 1000);
    m.cost = d.servers * (need.server_price + d.cache_gb * need.gb_price) + d.file_servers * need.file_price;
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.servers < 1 || d.servers > 100 || d.cache_gb < 0 || d.cache_gb > 256 || d.file_servers < 1 || d.file_servers > 200) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"servers", m.server_busy && *m.server_busy <= Frac(75, 100)},
        {"disk", m.disk_busy <= Frac(1)},
        {"network", m.link_busy && *m.link_busy <= Frac(70, 100)},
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
    Need n{j.num("searches"), j.num("opens"), j.num("server_rps"), j.num("books"), j.num("book_mb"), j.num("disk_gb"), j.num("link_mbps"), j.num("server_price"), j.num("gb_price"), j.num("file_price"), j.num("budget"), {}};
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
        cout << "{\"servers\": " << d->servers << ", \"cache_gb\": " << d->cache_gb << ", \"file_servers\": " << d->file_servers << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
