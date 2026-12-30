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

// What the archive must carry. Every name is the one in the statement.
struct Need {
    long long years, gb_first, gb_year, rps_first, rps_year, shard_gb, shard_rps, move_gb, price, budget;
};

struct Design {
    long long now, later, split_year;
};

struct Result {
    Frac disk_used, rps_used, moved_gb;
    long long cost = 0;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The plan to follow, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    // The fewest shards that carry the data and the lookups of this year.
    auto fewest = [&](long long year) {
        long long gb = need.gb_first + (year - 1) * need.gb_year, rps = need.rps_first + (year - 1) * need.rps_year;
        long long gb_room = 80 * need.shard_gb, rps_room = 70 * need.shard_rps;
        return max((gb * 100 + gb_room - 1) / gb_room, (rps * 100 + rps_room - 1) / rps_room);
    };

    const long long years = need.years, end = fewest(years);
    if (end > 64) return nullopt;
    // the plan without a split: the shards of the last year from the start
    Design best{end, end, years};
    long long least = end * years;
    for (long long split = 1; split < years; split++) {
        long long gb = need.gb_first + (split - 1) * need.gb_year;
        for (long long now = fewest(split); now <= 64; now++) {
            for (long long later = end; later <= 64; later++) {
                long long shard_years = now * split + later * (years - split);
                if (shard_years >= least) break;
                long long both = lcm(now, later);
                if (gb * (both - min(now, later)) <= need.move_gb * both) {
                    least = shard_years;
                    best = {now, later, split};
                    break;
                }
            }
        }
    }
    if (least * need.price > need.budget) return nullopt;
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// The fullest and the busiest shard of all years, the data moved and the price. Exact fractions.
Result simulate(const Need& need, const Design& d) {
    Result m;
    for (long long year = 1; year <= need.years; year++) {
        long long gb = need.gb_first + (year - 1) * need.gb_year;
        long long rps = need.rps_first + (year - 1) * need.rps_year;
        long long shards = year <= d.split_year ? d.now : d.later;
        m.disk_used = max(m.disk_used, Frac(gb, shards * need.shard_gb));
        m.rps_used = max(m.rps_used, Frac(rps, shards * need.shard_rps));
        m.cost += shards * need.price;
        if (year == d.split_year && year < need.years) m.moved_gb = Frac(gb) * (Frac(1) - Frac(min(d.now, d.later), lcm(d.now, d.later)));
    }
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.now < 1 || d.now > 64 || d.later < 1 || d.later > 64 || d.split_year < 1 || d.split_year > 10) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"size", m.disk_used <= Frac(80, 100)},
        {"load", m.rps_used <= Frac(70, 100)},
        {"moved", m.moved_gb <= Frac(need.move_gb)},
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
    n.years = j.num("years");
    n.gb_first = j.num("gb_first");
    n.gb_year = j.num("gb_year");
    n.rps_first = j.num("rps_first");
    n.rps_year = j.num("rps_year");
    n.shard_gb = j.num("shard_gb");
    n.shard_rps = j.num("shard_rps");
    n.move_gb = j.num("move_gb");
    n.price = j.num("price");
    n.budget = j.num("budget");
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
        cout << "{\"now\": " << d->now << ", \"later\": " << d->later << ", \"split_year\": " << d->split_year << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
