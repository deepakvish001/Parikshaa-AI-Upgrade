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

// The payments, the bank and the limits. Every name is the one in the statement.
struct Need {
    long long payments, copy_ms, gap_ms, wait_ms, paid_of_10000, bank_calls, workers, server_price, zone_price, budget;
    vector<pair<long long, long long>> answers;  // rows of ms, percent
};

struct Design {
    long long zones, servers, timeout_ms, tries;
};

struct Result {
    Frac paid, bank_calls;
    optional<Frac> worker_busy;  // empty when no zone is left
    long long wait_ms, cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The design to rent, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    optional<Design> best;
    long long price = need.budget + 1;
    for (auto [timeout, percent] : need.answers) {
        for (long long tries = 1; tries <= 5; tries++) {
            for (long long zones = 2; zones <= 4; zones++) {
                // with one server in each zone: how busy are its workers?
                Design design{zones, 1, timeout, tries};
                auto held = report(need, design);  // paid, wait, bank, workers, cost
                if (!held[0].second || !held[1].second || !held[2].second) continue;
                design.servers = (*simulate(need, design).worker_busy * Frac(100, 70)).up();
                long long cost = zones * (need.zone_price + design.servers * need.server_price);
                if (design.servers <= 100 && cost < price) price = cost, best = design;
            }
        }
    }
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// The gateway at its peak with one zone down. The numbers are exact fractions.
Result simulate(const Need& need, const Design& d) {
    long long held = 0, answered = 0;
    for (auto [ms, percent] : need.answers) {
        if (ms > d.timeout_ms) continue;
        held += (percent - answered) * ms;
        answered = percent;
    }
    Frac cut(100 - answered, 100);
    Frac call_ms = Frac(held, 100) + cut * Frac(d.timeout_ms);
    Frac calls(0), failed(1);
    for (int k = 0; k < d.tries; k++) {
        calls = calls + failed;
        failed = failed * cut;
    }
    long long copy = (d.zones - 1) * need.copy_ms;
    Frac busy = Frac(need.payments, 1000) * (Frac(copy) + calls * call_ms);
    long long left = (d.zones - 1) * d.servers * need.workers;
    Result m;
    m.paid = Frac(1) - failed;
    m.wait_ms = copy + d.tries * d.timeout_ms + (d.tries - 1) * need.gap_ms;
    m.bank_calls = Frac(need.payments) * calls;
    if (left > 0) m.worker_busy = busy / Frac(left);
    m.cost = d.zones * (need.zone_price + d.servers * need.server_price);
    return m;
}

bool inside(long long x, long long low, long long high) { return low <= x && x <= high; }

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (!inside(d.zones, 1, 4) || !inside(d.servers, 1, 100) || !inside(d.timeout_ms, 100, 5000) || !inside(d.tries, 1, 5) || d.timeout_ms % 100 != 0) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"paid", m.paid >= Frac(need.paid_of_10000, 10000)},
        {"wait", m.wait_ms <= need.wait_ms},
        {"bank", m.bank_calls <= Frac(need.bank_calls)},
        {"workers", m.worker_busy && *m.worker_busy <= Frac(70, 100)},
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
    Need n{j.num("payments"), j.num("copy_ms"), j.num("gap_ms"), j.num("wait_ms"), j.num("paid_of_10000"), j.num("bank_calls"), j.num("workers"), j.num("server_price"), j.num("zone_price"), j.num("budget"), {}};
    for (const Json& row : j.list("answers")) n.answers.push_back({row.at(0).num(), row.at(1).num()});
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
        cout << "{\"zones\": " << d->zones << ", \"servers\": " << d->servers << ", \"timeout_ms\": " << d->timeout_ms << ", \"tries\": " << d->tries << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
