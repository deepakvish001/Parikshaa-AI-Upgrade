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

// What the board must carry. Every name is the one in the statement.
struct Need {
    long long calls, server_rps, zone_fee, limit_ms, budget;
    array<long long, 3> price, ms;  // of the zones a, b, c, in this order
};

struct Design {
    long long a, b, c;
};

struct Result {
    optional<Frac> normal, answer_ms;  // empty without servers
    array<optional<Frac>, 3> lost;     // with zone a, b, c gone; empty when nobody is left
    long long cost = 0;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The servers in each zone, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    auto up = [](long long x, long long y) { return (x + y - 1) / y; };
    long long whole = up(need.calls * 100, 50 * need.server_rps), left = up(need.calls * 100, 85 * need.server_rps);
    array<long long, 3> late;
    for (int z = 0; z < 3; z++) late[z] = need.ms[z] - need.limit_ms;
    optional<Design> best;
    long long lowest = need.budget + 1;
    for (long long a = 0; a <= 40; a++) {
        for (long long b = 0; b <= 40; b++) {
            if (a + b < left) continue;
            long long c = max({0LL, whole - a - b, left - a, left - b});
            long long over = a * late[0] + b * late[1];
            if (over + c * late[2] > 0) {
                if (late[2] >= 0) continue;
                c = up(over, -late[2]);  // so many quick servers bring the mean down
            }
            if (c > 40) continue;
            Design design{a, b, c};
            long long cost = simulate(need, design).cost;
            if (cost < lowest) lowest = cost, best = design;
        }
    }
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// The dispatch board at its peak: all zones up, and then with each zone lost in turn.
Result simulate(const Need& need, const Design& d) {
    array<long long, 3> count{d.a, d.b, d.c};
    long long whole = d.a + d.b + d.c, waits = 0;
    Result m;
    for (int z = 0; z < 3; z++) {
        long long left = whole - count[z];
        if (left > 0) m.lost[z] = Frac(need.calls, left * need.server_rps);
        waits += count[z] * need.ms[z];
        m.cost += count[z] * need.price[z] + (count[z] > 0 ? need.zone_fee : 0);
    }
    if (whole > 0) {
        m.normal = Frac(need.calls, whole * need.server_rps);
        m.answer_ms = Frac(waits, whole);
    }
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.a < 0 || d.a > 40 || d.b < 0 || d.b > 40 || d.c < 0 || d.c > 40) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"normal", m.normal && *m.normal <= Frac(50, 100)},
        {"zone_lost", all_of(m.lost.begin(), m.lost.end(), [](auto& busy) { return busy && *busy <= Frac(85, 100); })},
        {"answer_ms", m.answer_ms && *m.answer_ms <= Frac(need.limit_ms)},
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
    const Json &price = j.get("price"), &ms = j.get("ms");
    return Need{j.num("calls"), j.num("server_rps"), j.num("zone_fee"), j.num("limit_ms"), j.num("budget"),
                {price.num("a"), price.num("b"), price.num("c")}, {ms.num("a"), ms.num("b"), ms.num("c")}};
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
        cout << "{\"a\": " << d->a << ", \"b\": " << d->b << ", \"c\": " << d->c << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
