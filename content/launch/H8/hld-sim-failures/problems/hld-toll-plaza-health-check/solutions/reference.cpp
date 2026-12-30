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

// What the plaza must carry. Every name is the one in the statement.
struct Need {
    long long rate, server_rps, lanes, lost_limit, alarms_a_day, server_price, check_price, budget;
    vector<pair<long long, long long>> misses;  // rows of seconds, per_thousand
};

struct Design {
    long long servers, interval_s, timeout_s, threshold;
};

struct Result {
    long long notice;
    Frac lost, alarms, load, cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The servers and their check, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    auto up = [](long long x, long long y) { return (x + y - 1) / y; };
    optional<Design> best;
    Frac lowest = need.budget;
    for (auto [timeout, per_thousand] : need.misses) {
        for (long long interval = 1; interval <= 30; interval++) {
            // room for requests on a server, in units of 1 / (100 * interval)
            long long room = 70 * need.server_rps * interval - 100 * need.lanes;
            if (room <= 0) continue;
            for (long long threshold = 1; threshold <= 8; threshold++) {
                long long notice = interval * threshold + timeout;
                long long by_load = 1 + up(need.rate * 100 * interval, room);
                long long by_loss = up(need.rate * notice, need.lost_limit);
                Design design{max({2LL, by_load, by_loss}), interval, timeout, threshold};
                if (design.servers > 200) continue;
                Result m = simulate(need, design);
                if (m.alarms <= Frac(need.alarms_a_day) && m.cost <= lowest) lowest = m.cost, best = design;
            }
        }
    }
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// The plaza's servers with this design. Every value is an exact fraction.
Result simulate(const Need& need, const Design& d) {
    long long miss = 0;  // of 1000 checks
    for (auto [seconds, per_thousand] : need.misses)
        if (seconds <= d.timeout_s) miss = per_thousand;
    Frac checks(need.lanes, d.interval_s);  // a second, on each server
    Result m;
    m.notice = d.interval_s * d.threshold + d.timeout_s;  // it dies just after a good check
    m.lost = Frac(need.rate * m.notice, d.servers);
    m.alarms = checks * Frac(d.servers * 86400);
    for (int i = 0; i < d.threshold; i++) m.alarms = m.alarms * Frac(miss, 1000);
    m.load = Frac(need.rate, d.servers - 1) + checks;
    m.cost = Frac(d.servers) * (Frac(need.server_price) + checks * Frac(need.check_price));
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.servers < 2 || d.servers > 200 || d.interval_s < 1 || d.interval_s > 30 || d.timeout_s < 1 || d.timeout_s > 10 || d.threshold < 1 || d.threshold > 8) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"lost", m.lost <= Frac(need.lost_limit)},
        {"alarms", m.alarms <= Frac(need.alarms_a_day)},
        {"load", m.load <= Frac(70 * need.server_rps, 100)},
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

Need read(const Json& j) {
    Need n{j.num("rate"), j.num("server_rps"), j.num("lanes"), j.num("lost_limit"), j.num("alarms_a_day"), j.num("server_price"), j.num("check_price"), j.num("budget"), {}};
    for (const Json& row : j.list("misses")) n.misses.push_back({row.at(0).num(), row.at(1).num()});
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
        cout << "{\"servers\": " << d->servers << ", \"interval_s\": " << d->interval_s << ", \"timeout_s\": " << d->timeout_s << ", \"threshold\": " << d->threshold << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
