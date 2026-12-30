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

// The listeners of one region: near (in India) or far (abroad).
struct Region {
    long long rps, origin_ms, edge_ms, cdn_price;
};

// What the archive must carry. Every name is the one in the statement.
struct Need {
    Region near, far;
    long long hit_percent, server_rps, serve_ms, near_limit_ms, far_limit_ms, server_price, budget;
};

struct Design {
    long long near_cdn, far_cdn, servers;
};

struct Result {
    Frac at_origin, busy;
    optional<Frac> near_ms, far_ms;  // empty when the origin cannot keep up
    Frac cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The design to rent, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    // Everything but the budget, which comes last.
    auto holds = [&](const Design& design) {
        auto held = report(need, design);
        return held[0].second && held[1].second && held[2].second;
    };

    optional<Design> best;
    Frac cheapest;
    for (long long near = 0; near <= 10; near++) {
        for (long long far = 0; far <= 10; far++) {
            long long low = 1, high = 200;
            if (!holds({near, far, high})) continue;
            while (low < high) {
                long long middle = (low + high) / 2;
                if (holds({near, far, middle})) high = middle;
                else low = middle + 1;
            }
            Design design{near, far, low};
            Frac cost = simulate(need, design).cost;
            if (!best || cost < cheapest) cheapest = cost, best = design;
        }
    }
    if (cheapest > Frac(need.budget)) return nullopt;
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// One second of the archive at its peak. The numbers are exact fractions.
Result simulate(const Need& need, const Design& d) {
    Frac near_share(d.near_cdn, 10), far_share(d.far_cdn, 10);
    // the part of the requests that reaches the origin
    Frac near_on = Frac(1) - near_share * Frac(need.hit_percent, 100), far_on = Frac(1) - far_share * Frac(need.hit_percent, 100);
    Result m;
    m.at_origin = near_on * Frac(need.near.rps) + far_on * Frac(need.far.rps);
    m.busy = m.at_origin / Frac(d.servers * need.server_rps);
    if (m.busy < Frac(1)) {
        Frac wait = Frac(need.serve_ms) / (Frac(1) - m.busy);
        m.near_ms = near_share * Frac(need.near.edge_ms) + near_on * (Frac(need.near.origin_ms) + wait);
        m.far_ms = far_share * Frac(need.far.edge_ms) + far_on * (Frac(need.far.origin_ms) + wait);
    }
    m.cost = Frac(d.servers * need.server_price) + near_share * Frac(need.near.rps * need.near.cdn_price, 1000) + far_share * Frac(need.far.rps * need.far.cdn_price, 1000);
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.near_cdn < 0 || d.near_cdn > 10 || d.far_cdn < 0 || d.far_cdn > 10 || d.servers < 1 || d.servers > 200) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"origin", m.busy <= Frac(70, 100)},
        {"near_time", m.near_ms && *m.near_ms <= Frac(need.near_limit_ms)},
        {"far_time", m.far_ms && *m.far_ms <= Frac(need.far_limit_ms)},
        {"cost", m.cost <= Frac(need.budget)},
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

Region region(const Json& j) {
    return {j.num("rps"), j.num("origin_ms"), j.num("edge_ms"), j.num("cdn_price")};
}

Need read(const Json& j) {
    Need n;
    n.hit_percent = j.num("hit_percent");
    n.server_rps = j.num("server_rps");
    n.serve_ms = j.num("serve_ms");
    n.near_limit_ms = j.num("near_limit_ms");
    n.far_limit_ms = j.num("far_limit_ms");
    n.server_price = j.num("server_price");
    n.budget = j.num("budget");
    n.near = region(j.get("near"));
    n.far = region(j.get("far"));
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
        cout << "{\"near_cdn\": " << d->near_cdn << ", \"far_cdn\": " << d->far_cdn << ", \"servers\": " << d->servers << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
