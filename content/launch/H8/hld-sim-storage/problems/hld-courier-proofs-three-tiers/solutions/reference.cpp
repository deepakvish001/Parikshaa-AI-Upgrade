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

// What the photo store must carry. Every name is the one in the statement.
struct Need {
    long long gb_day, keep_days, hot_room, hot_percent, limit_ms, warm_min, budget;
    vector<pair<long long, long long>> reads;  // rows of age, count
    array<long long, 3> read_ms, price, fee;   // hot, warm, cold
};

struct Design {
    long long hot_days, warm_days;
};

struct Result {
    long long hot_gb;
    Frac hot_share, mean_ms;
    long long cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The design to use, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    const long long keep = need.keep_days;
    vector<long long> below(keep + 1, 0);  // below[a]: reads a day of all ages under a
    for (long long age = 0; age < keep; age++) {
        long long now = 0;
        for (auto [start, count] : need.reads)
            if (start <= age) now = count;
        below[age + 1] = below[age] + now;
    }
    const long long total = below[keep];
    const auto &ms = need.read_ms, &price = need.price, &fee = need.fee;
    optional<Design> best;
    long long cheapest = LLONG_MAX;
    for (long long hot = 0; hot <= keep && hot * need.gb_day <= need.hot_room; hot++) {
        long long in_hot = below[hot];
        if (in_hot * 100 < need.hot_percent * total) continue;
        for (long long warm = 0; hot + warm <= keep; warm++) {
            long long in_warm = below[hot + warm] - in_hot, in_cold = total - below[hot + warm];
            if (in_hot * ms[0] + in_warm * ms[1] + in_cold * ms[2] > need.limit_ms * total) continue;
            long long billed = warm == 0 ? 0 : max(warm, need.warm_min);
            long long storage = need.gb_day * (hot * price[0] + billed * price[1] + (keep - hot - warm) * price[2]);
            long long cost = storage + 30 * (in_hot * fee[0] + in_warm * fee[1] + in_cold * fee[2]);
            if (cost < cheapest) cheapest = cost, best = Design{hot, warm};
        }
    }
    if (cheapest > need.budget) return nullopt;
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// One normal day: which age lies where, who reads it, and the bill of a month.
Result simulate(const Need& need, const Design& d) {
    array<long long, 3> days{}, reads{};  // hot, warm, cold
    for (long long age = 0; age < need.keep_days; age++) {
        int tier = age < d.hot_days ? 0 : age < d.hot_days + d.warm_days ? 1 : 2;
        long long now = 0;
        for (auto [start, count] : need.reads)
            if (start <= age) now = count;
        days[tier]++;
        reads[tier] += now;
    }
    array<long long, 3> billed{days[0], days[1] > 0 ? max(days[1], need.warm_min) : 0, days[2]};
    long long all = 0, ms = 0, cost = 0;
    for (int tier = 0; tier < 3; tier++) {
        all += reads[tier];
        ms += reads[tier] * need.read_ms[tier];
        cost += need.gb_day * billed[tier] * need.price[tier] + 30 * reads[tier] * need.fee[tier];
    }
    return {need.gb_day * days[0], Frac(reads[0], all), Frac(ms, all), cost};
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.hot_days < 0 || d.hot_days > 180 || d.warm_days < 0 || d.warm_days > 180) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"room", m.hot_gb <= need.hot_room},
        {"hot_reads", m.hot_share >= Frac(need.hot_percent, 100)},
        {"read_time", m.mean_ms <= Frac(need.limit_ms)},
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
    n.gb_day = j.num("gb_day");
    n.keep_days = j.num("keep_days");
    n.hot_room = j.num("hot_room");
    n.hot_percent = j.num("hot_percent");
    n.limit_ms = j.num("limit_ms");
    n.warm_min = j.num("warm_min");
    n.budget = j.num("budget");
    for (const Json& row : j.list("reads")) n.reads.push_back({row.at(0).num(), row.at(1).num()});
    for (int tier = 0; tier < 3; tier++) {
        n.read_ms[tier] = j.get("read_ms").at(tier).num();
        n.price[tier] = j.get("price").at(tier).num();
        n.fee[tier] = j.get("fee").at(tier).num();
    }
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
        cout << "{\"hot_days\": " << d->hot_days << ", \"warm_days\": " << d->warm_days << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
