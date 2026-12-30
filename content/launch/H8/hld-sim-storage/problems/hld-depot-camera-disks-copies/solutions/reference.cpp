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

// A disk type: its space in TB, its price, and how many percent of such disks fail in a year.
struct DiskType {
    long long tb, price, fail_percent;
};

// What the store must carry. Every name is the one in the statement.
struct Need {
    long long cameras, gb_day, years, rebuild_gb, loss_one_in, slots, budget;
    vector<DiskType> types;
};

struct Design {
    long long type, disks, copies;
};

struct Result {
    Frac filled, loss;
    long long cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The design to buy, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    long long data = need.cameras * need.gb_day * 365 * need.years;
    optional<Design> best;
    long long cheapest = LLONG_MAX;
    for (long long type = 0; type < (long long)need.types.size(); type++) {
        const DiskType& disk = need.types[type];
        long long room = disk.tb * 1000 * 80;  // hundredths of a GB that one disk may hold
        for (long long copies = 1; copies <= 4; copies++) {
            Design design{type, max(copies, (data * copies * 100 + room - 1) / room), copies};
            auto held = report(need, design);
            if (!all_of(held.begin(), held.end(), [](auto& row) { return row.second; })) continue;
            long long cost = design.disks * disk.price;
            if (cost < cheapest) cheapest = cost, best = design;
        }
    }
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// What this store holds, how safe it is and what it costs. The numbers are exact fractions.
Result simulate(const Need& need, const Design& d) {
    const DiskType& disk = need.types[d.type];
    long long data = need.cameras * need.gb_day * 365 * need.years;
    Frac p(disk.fail_percent, 100), hours(disk.tb * 1000, need.rebuild_gb);
    Frac loss = p * Frac(d.copies);
    for (int other = 1; other < d.copies; other++) loss = loss * (p * hours / Frac(8760));
    return {Frac(data * d.copies, d.disks * disk.tb * 1000), loss, d.disks * disk.price};
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.type < 0 || d.type >= (long long)need.types.size() || d.disks < 1 || d.disks > 1000 || d.copies < 1 || d.copies > 4) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"space", m.filled <= Frac(80, 100)},
        {"apart", d.disks >= d.copies},
        {"loss", m.loss <= Frac(1, need.loss_one_in)},
        {"rack", d.disks <= need.slots},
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
    n.cameras = j.num("cameras");
    n.gb_day = j.num("gb_day");
    n.years = j.num("years");
    n.rebuild_gb = j.num("rebuild_gb");
    n.loss_one_in = j.num("loss_one_in");
    n.slots = j.num("slots");
    n.budget = j.num("budget");
    for (const Json& row : j.list("types")) n.types.push_back({row.at(0).num(), row.at(1).num(), row.at(2).num()});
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
        cout << "{\"type\": " << d->type << ", \"disks\": " << d->disks << ", \"copies\": " << d->copies << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
