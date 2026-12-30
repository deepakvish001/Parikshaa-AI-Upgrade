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

// A type of machine: the work units it can do in a second, and its price.
struct Machine {
    long long units, price;
};

// What the database must carry. Every name is the one in the statement.
struct Need {
    long long lookups, desk, writes, write_units, batch_units, apply_ms, limit_ms, budget;
    vector<Machine> machines;
};

struct Design {
    long long machine, replicas, batch_ms;
};

struct Result {
    Frac primary_busy, replica_busy;
    optional<Frac> behind_ms;  // empty when the replica never catches up
    long long cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The design to rent, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    const long long write_work = need.writes * need.write_units;

    // The fewest replicas that hold with this wait between batches; LLONG_MAX when no number does.
    auto fewest = [&](long long units, long long batch_ms) {
        // the busiest a replica may be, as top / bottom: from apply / (1 - busy) <= left, and never above 80%
        long long bottom = need.limit_ms - batch_ms, top = bottom - need.apply_ms;
        if (top * 100 > bottom * 80) top = 80, bottom = 100;
        long long fixed = write_work * batch_ms + need.batch_units * 1000;
        long long room = units * top * batch_ms - fixed * bottom;
        return room <= 0 ? LLONG_MAX : (need.lookups * bottom * batch_ms + room - 1) / room;
    };

    optional<Design> best;
    long long cheapest = LLONG_MAX;
    for (long long i = 0; i < (long long)need.machines.size(); i++) {
        auto [units, price] = need.machines[i];
        if ((need.desk + write_work) * 100 > units * 70) continue;
        for (long long batch_ms = 1; batch_ms <= min(500LL, need.limit_ms - 1); batch_ms++) {
            long long replicas = fewest(units, batch_ms);
            if (replicas > 60 || (1 + replicas) * price >= cheapest) continue;
            cheapest = (1 + replicas) * price;
            best = Design{i, replicas, batch_ms};
        }
    }
    if (cheapest > need.budget) return nullopt;
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// How busy both kinds of machine are, how far behind a replica is, and the price. Exact fractions.
Result simulate(const Need& need, const Design& d) {
    auto [units, price] = need.machines[d.machine];
    long long write_work = need.writes * need.write_units;
    Frac batch_work(need.batch_units * 1000, d.batch_ms);
    Result m;
    m.primary_busy = Frac(need.desk + write_work, units);
    m.replica_busy = (Frac(need.lookups, d.replicas) + Frac(write_work) + batch_work) / Frac(units);
    if (m.replica_busy < Frac(1)) m.behind_ms = Frac(d.batch_ms) + Frac(need.apply_ms) / (Frac(1) - m.replica_busy);
    m.cost = (1 + d.replicas) * price;
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.machine < 0 || d.machine >= (long long)need.machines.size() || d.replicas < 1 || d.replicas > 60 || d.batch_ms < 1 || d.batch_ms > 500) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"primary", m.primary_busy <= Frac(70, 100)},
        {"replicas", m.replica_busy <= Frac(80, 100)},
        {"behind", m.behind_ms && *m.behind_ms <= Frac(need.limit_ms)},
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
    n.lookups = j.num("lookups");
    n.desk = j.num("desk");
    n.writes = j.num("writes");
    n.write_units = j.num("write_units");
    n.batch_units = j.num("batch_units");
    n.apply_ms = j.num("apply_ms");
    n.limit_ms = j.num("limit_ms");
    n.budget = j.num("budget");
    for (const Json& row : j.list("machines")) n.machines.push_back({row.at(0).num(), row.at(1).num()});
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
        cout << "{\"machine\": " << d->machine << ", \"replicas\": " << d->replicas << ", \"batch_ms\": " << d->batch_ms << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
