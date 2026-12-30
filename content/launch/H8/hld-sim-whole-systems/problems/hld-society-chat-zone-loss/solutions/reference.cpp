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

struct Kind {
    long long people, joins, price;  // of one connection server
};

// What the service must carry. Every name is the one in the statement.
struct Need {
    long long online, messages, back_s, history, store_ops, safe, zone_price, store_price, copy_price, budget;
    vector<Kind> kinds;
};

struct Design {
    long long zones, kind, servers, stores, copies;
};

struct Result {
    long long room_for;
    Frac back_after, store_busy;
    long long copies_left, cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The design to rent, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    auto up = [](long long a, long long b) { return (a + b - 1) / b; };
    long long copies = need.safe + 1;
    optional<Design> best;
    long long price = LLONG_MAX;
    for (long long zones = max(2LL, copies); zones <= 5; zones++) {
        long long left = zones - 1;
        for (int kind = 0; kind < (int)need.kinds.size(); kind++) {
            const Kind& k = need.kinds[kind];
            long long servers = max(up(need.online, left * k.people), up(need.online, zones * left * k.joins * need.back_s));
            long long requests = need.messages * min(copies, left) + left * servers * k.joins * need.history;
            long long stores = max(1LL, up(requests * 100, 80 * left * need.store_ops));
            if (servers > 100 || stores > 100) continue;
            Design design{zones, kind, servers, stores, copies};
            long long cost = simulate(need, design).cost;
            if (cost < price) price = cost, best = design;
        }
    }
    if (price > need.budget) return nullopt;
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// The peak just after one zone has died. The numbers are exact.
Result simulate(const Need& need, const Design& d) {
    auto [people, joins, price] = need.kinds[d.kind];
    long long left = d.zones - 1;
    long long storm = left * d.servers * joins;  // people let in each second
    long long requests = need.messages * min(d.copies, left) + storm * need.history;
    Result m;
    m.room_for = left * d.servers * people;
    m.back_after = Frac(need.online, d.zones * storm);
    m.store_busy = Frac(requests, left * d.stores * need.store_ops);
    m.copies_left = d.copies - 1;
    m.cost = d.zones * (need.zone_price + d.servers * price + d.stores * need.store_price) + d.copies * need.copy_price;
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    auto inside = [](long long x, long long low, long long high) { return low <= x && x <= high; };
    bool is_design = inside(d.zones, 2, 5) && inside(d.kind, 0, 2) && inside(d.servers, 1, 100) && inside(d.stores, 1, 100) && inside(d.copies, 1, 5);
    if (!is_design) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"room", m.room_for >= need.online},
        {"back", m.back_after <= Frac(need.back_s)},
        {"store", m.store_busy <= Frac(80, 100)},
        {"safe", d.copies <= d.zones && m.copies_left >= need.safe},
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
    Need n{j.num("online"), j.num("messages"), j.num("back_s"), j.num("history"), j.num("store_ops"),
           j.num("safe"), j.num("zone_price"), j.num("store_price"), j.num("copy_price"), j.num("budget"), {}};
    for (const Json& row : j.list("kinds")) n.kinds.push_back({row.at(0).num(), row.at(1).num(), row.at(2).num()});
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
        cout << "{\"zones\": " << d->zones << ", \"kind\": " << d->kind << ", \"servers\": " << d->servers
             << ", \"stores\": " << d->stores << ", \"copies\": " << d->copies << "}" << "\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
