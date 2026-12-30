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

// What the ledger must carry. Every name is the one in the statement.
struct Need {
    long long reads, writes, copy_rps, limit_ms, budget;
    array<long long, 6> price, ms;  // of the sites a, b, c, d, e, f, in this order
    vector<vector<int>> failures;   // each row: the sites that go down together, 0 for a to 5 for f
};

struct Design {
    array<long long, 6> copies;  // in the sites a, b, c, d, e, f, in this order
    long long write, read;
};

struct Result {
    long long copies, fewest, cost;
    optional<Frac> load;           // empty without copies
    optional<long long> write_ms;  // empty when the write waits for a copy that does not exist
};

// All are written out below your function.
vector<long long> waits(const Need& need, const array<long long, 6>& copies);  // the answer times of all copies, rising
long long fewest(const Need& need, const array<long long, 6>& copies);         // the copies alive in the worst failure
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The copies and the two quorums, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    optional<Design> best;
    long long lowest = need.budget + 1;
    for (int code = 1; code < 729; code++) {  // 3 choices in each of 6 sites
        array<long long, 6> copies;
        long long all = 0, cost = 0;
        for (int site = 0, rest = code; site < 6; site++, rest /= 3) {
            copies[site] = rest % 3;
            all += copies[site];
            cost += copies[site] * need.price[site];
        }
        if (cost >= lowest) continue;
        long long alive = fewest(need, copies);
        vector<long long> times = waits(need, copies);
        for (long long write = all / 2 + 1; write <= alive; write++) {
            long long read = all + 1 - write;
            bool light = need.reads * read <= (need.copy_rps - need.writes) * all;
            if (read <= alive && light && times[write - 1] <= need.limit_ms) {
                lowest = cost;
                best = Design{copies, write, read};
                break;
            }
        }
    }
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
vector<long long> waits(const Need& need, const array<long long, 6>& copies) {
    vector<long long> out;
    for (int site = 0; site < 6; site++) out.insert(out.end(), copies[site], need.ms[site]);
    sort(out.begin(), out.end());
    return out;
}

long long fewest(const Need& need, const array<long long, 6>& copies) {
    long long all = accumulate(copies.begin(), copies.end(), 0LL), out = all;
    for (const vector<int>& down : need.failures) {
        long long left = all;
        for (int site : down) left -= copies[site];
        out = min(out, left);
    }
    return out;
}

// The ledger with this design: copies left in the worst failure, load of a copy, wait of a write, price.
Result simulate(const Need& need, const Design& d) {
    vector<long long> times = waits(need, d.copies);
    Result m;
    m.copies = times.size();
    m.fewest = fewest(need, d.copies);
    if (m.copies > 0) m.load = Frac(need.reads * d.read, m.copies) + Frac(need.writes);
    if (d.write <= m.copies) m.write_ms = times[d.write - 1];
    m.cost = 0;
    for (int site = 0; site < 6; site++) m.cost += d.copies[site] * need.price[site];
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    bool sites = all_of(d.copies.begin(), d.copies.end(), [](long long n) { return 0 <= n && n <= 2; });
    if (!sites || d.write < 1 || d.write > 12 || d.read < 1 || d.read > 12) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"fresh", d.write + d.read > m.copies && 2 * d.write > m.copies},
        {"live", m.fewest >= d.write && m.fewest >= d.read},
        {"load", m.load && *m.load <= Frac(need.copy_rps)},
        {"write_ms", m.write_ms && *m.write_ms <= need.limit_ms},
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
    Need n{j.num("reads"), j.num("writes"), j.num("copy_rps"), j.num("limit_ms"), j.num("budget"), {}, {}, {}};
    for (int site = 0; site < 6; site++) {
        string name(1, 'a' + site);
        n.price[site] = j.get("price").num(name);
        n.ms[site] = j.get("ms").num(name);
    }
    for (const Json& row : j.list("failures")) {
        n.failures.emplace_back();
        for (const Json& site : row.list()) n.failures.back().push_back(site.text()[0] - 'a');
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
        cout << "{";
        for (int site = 0; site < 6; site++) cout << "\"" << char('a' + site) << "\": " << d->copies[site] << ", ";
        cout << "\"write\": " << d->write << ", \"read\": " << d->read << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
