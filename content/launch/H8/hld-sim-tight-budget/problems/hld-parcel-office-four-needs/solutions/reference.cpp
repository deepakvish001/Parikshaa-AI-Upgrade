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

// What the zone must store. Every name is the one in the statement.
struct Need {
    long long scans, scan_us, batch_us, limit_ms, lose, total_gb, disk_gb, machine_price, disk_price, budget;
    vector<pair<long long, long long>> zips;  // rows of left, us
};

struct Design {
    long long machines, disks, batch, zip;
};

struct Result {
    optional<Frac> fresh_us;  // empty when the machine cannot keep up
    long long lost, has_gb;
    Frac needs_gb;
    long long cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The design to rent, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    for (int zip = 0; zip < (int)need.zips.size(); zip++) {
        for (long long machines = 1; machines <= 100; machines++) {
            long long gb = 100 * machines * need.disk_gb;
            long long disks = max(1LL, (need.total_gb * need.zips[zip].first + gb - 1) / gb);
            if (disks > 12 || machines * (need.machine_price + disks * need.disk_price) > need.budget) continue;
            long long most = min(200LL, need.lose / machines + 1);
            for (long long batch = 1; batch <= most; batch++) {
                Design design{machines, disks, batch, zip};
                auto held = report(need, design);
                if (all_of(held.begin(), held.end(), [](auto& one) { return one.second; })) return design;
            }
        }
    }
    return nullopt;
}

// ---- The simulator. The judge runs your design in the same one. ----
// What one machine does with its scans, what a power cut takes, the room and the cost. Exact numbers.
Result simulate(const Need& need, const Design& d) {
    auto [left, us] = need.zips[d.zip];
    long long work = d.batch * (need.scan_us + us) + need.batch_us;  // microseconds for one batch
    long long load = need.scans * work, room = d.machines * d.batch * 1'000'000;
    Result m;
    if (load < room) {
        Frac fill((d.batch - 1) * d.machines * 1'000'000, need.scans);
        m.fresh_us = fill + Frac(work * room, room - load);
    }
    m.lost = d.machines * (d.batch - 1);
    m.has_gb = d.machines * d.disks * need.disk_gb;
    m.needs_gb = Frac(need.total_gb * left, 100);
    m.cost = d.machines * (need.machine_price + d.disks * need.disk_price);
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    auto inside = [](long long x, long long low, long long high) { return low <= x && x <= high; };
    bool is_design = inside(d.machines, 1, 100) && inside(d.disks, 1, 12) && inside(d.batch, 1, 200) && inside(d.zip, 0, (int)need.zips.size() - 1);
    if (!is_design) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"fresh", m.fresh_us && *m.fresh_us <= Frac(need.limit_ms * 1000)},
        {"power_cut", m.lost <= need.lose},
        {"room", m.needs_gb <= Frac(m.has_gb)},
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
    Need n{j.num("scans"), j.num("scan_us"), j.num("batch_us"), j.num("limit_ms"), j.num("lose"),
           j.num("total_gb"), j.num("disk_gb"), j.num("machine_price"), j.num("disk_price"), j.num("budget"), {}};
    for (const Json& row : j.list("zips")) n.zips.push_back({row.at(0).num(), row.at(1).num()});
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
        cout << "{\"machines\": " << d->machines << ", \"disks\": " << d->disks << ", \"batch\": " << d->batch << ", \"zip\": " << d->zip << "}" << "\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
