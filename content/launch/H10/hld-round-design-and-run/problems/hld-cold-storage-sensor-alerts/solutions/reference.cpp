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

// The sensors, the parts to rent and the limits. Every name is the one in the statement.
struct Need {
    long long sensors, every_s, part_rps, call_ms, row_ms, check_rps, sms_s, away_s, catch_s;
    long long node_writes, node_gb, keep_days, part_price, worker_price, node_price, budget;
};

struct Design {
    long long partitions, workers, batch, checkers, nodes;
};

struct Result {
    Frac part_busy, alert_s, check_busy, written, to_write, write_busy, disk_busy;
    long long cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// a / b rounded up.
long long up(long long a, long long b) { return (a + b - 1) / b; }

// The design to rent, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    long long sensors = need.sensors, every = need.every_s;
    long long for_rate = up(sensors, every * need.part_rps);
    long long for_disk = up(sensors * 86400 * need.keep_days * 200, every * need.node_gb * 1000000000);
    long long enough_checkers = up(sensors, every * need.check_rps);
    optional<Design> best;
    long long price = need.budget + 1;
    for (long long batch = 1; batch <= 500; batch++) {
        long long batch_ms = need.call_ms + batch * need.row_ms;
        long long workers = up(sensors * (need.away_s + need.catch_s) * batch_ms, every * 1000 * batch * need.catch_s);
        long long nodes = max(for_disk, up(1000 * workers, batch_ms * need.node_writes));
        if (workers > 200 || nodes > 100) continue;
        // times sensors, so that nothing is divided
        bool quick = 1000 * batch * workers * every + (batch_ms + 1000 * need.sms_s) * sensors <= 10000 * sensors;
        if (!quick && 1 + need.sms_s > 10) continue;
        long long checkers = quick ? 0 : enough_checkers;
        long long partitions = max({for_rate, workers, checkers});
        if (partitions > 200) continue;
        Design design{partitions, workers, batch, checkers, nodes};
        long long cost = simulate(need, design).cost;
        if (cost < price) price = cost, best = design;
    }
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// The pipeline on a normal day, and while it clears the pile. The numbers are exact fractions.
Result simulate(const Need& need, const Design& d) {
    Frac r(need.sensors, need.every_s);
    long long batch_ms = need.call_ms + d.batch * need.row_ms;
    Frac batches(1000 * d.workers, batch_ms);  // a second, when no worker pauses
    Frac seen = d.checkers > 0 ? Frac(1) : Frac(d.batch * d.workers) / r + Frac(batch_ms, 1000);
    Result m;
    m.part_busy = r / Frac(d.partitions * need.part_rps);
    m.alert_s = seen + Frac(need.sms_s);
    m.check_busy = d.checkers > 0 ? r / Frac(d.checkers * need.check_rps) : Frac(0);
    m.written = batches * Frac(d.batch * need.catch_s);
    m.to_write = r * Frac(need.away_s + need.catch_s);
    m.write_busy = batches / Frac(d.nodes * need.node_writes);
    m.disk_busy = r * Frac(86400 * need.keep_days * 200) / Frac(d.nodes * need.node_gb * 1000000000);
    m.cost = d.partitions * need.part_price + (d.workers + d.checkers) * need.worker_price + d.nodes * need.node_price;
    return m;
}

bool inside(long long x, long long low, long long high) { return low <= x && x <= high; }

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (!inside(d.partitions, 1, 200) || !inside(d.workers, 1, 200) || !inside(d.batch, 1, 500) || !inside(d.checkers, 0, 200) || !inside(d.nodes, 1, 100)) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"queue", m.part_busy <= Frac(1) && d.partitions >= max(d.workers, d.checkers)},
        {"alerts", m.alert_s <= Frac(10) && m.check_busy <= Frac(1)},
        {"catch_up", m.written >= m.to_write},
        {"store", m.write_busy <= Frac(1) && m.disk_busy <= Frac(1)},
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
    return {j.num("sensors"), j.num("every_s"), j.num("part_rps"), j.num("call_ms"), j.num("row_ms"), j.num("check_rps"), j.num("sms_s"), j.num("away_s"), j.num("catch_s"),
            j.num("node_writes"), j.num("node_gb"), j.num("keep_days"), j.num("part_price"), j.num("worker_price"), j.num("node_price"), j.num("budget")};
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
        cout << "{\"partitions\": " << d->partitions << ", \"workers\": " << d->workers << ", \"batch\": " << d->batch
             << ", \"checkers\": " << d->checkers << ", \"nodes\": " << d->nodes << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
