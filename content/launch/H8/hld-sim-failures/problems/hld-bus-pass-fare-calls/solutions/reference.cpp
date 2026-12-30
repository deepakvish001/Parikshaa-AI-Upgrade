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

// What the site must carry. Every name is the one in the statement.
struct Need {
    long long renewals, wait_s, office_rps, worker_price, budget;
    map<string, vector<pair<long long, long long>>> answers;  // for "calm" and "slow": rows of seconds, percent
    map<string, long long> success;                           // for "calm" and "slow": a percent
};

struct Design {
    long long timeout_s, tries, workers;
};

struct Hour {
    Frac success, office, busy;  // the chance of a renewal, calls a second, busy workers
};

struct Result {
    map<string, Hour> hours;  // "calm" and "slow"
    long long wait, cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The design to use, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    set<long long> timeouts;
    for (auto& [name, rows] : need.answers)
        for (auto [seconds, percent] : rows) timeouts.insert(seconds);
    optional<Design> best;
    for (long long timeout : timeouts) {
        for (long long tries = 1; tries <= 6; tries++) {
            Design design{timeout, tries, 1};
            for (auto& [name, hour] : simulate(need, design).hours) design.workers = max(design.workers, (hour.busy * Frac(100, 80)).up());
            if (design.workers > 5000 || (best && design.workers >= best->workers)) continue;
            auto held = report(need, design);
            if (held[0].second && held[1].second && held[2].second) best = design;  // success, wait and office
        }
    }
    if (best && best->workers * need.worker_price > need.budget) return nullopt;
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// Both hours with this design. Every value is an exact fraction.
Result simulate(const Need& need, const Design& d) {
    Result m;
    for (auto& [name, rows] : need.answers) {
        long long answered = 0, spent = 0;  // out of 100 calls: the answers in time, and the seconds they took
        for (auto [seconds, percent] : rows) {
            if (seconds > d.timeout_s) continue;
            answered += percent;
            spent += seconds * percent;
        }
        Frac fail(100 - answered, 100);
        Frac held = fail * Frac(d.timeout_s) + Frac(spent, 100);
        Frac calls = 0, all_fail = 1;  // the mean number of tries of one renewal
        for (int i = 0; i < d.tries; i++) {
            calls = calls + all_fail;
            all_fail = all_fail * fail;
        }
        Frac office = calls * Frac(need.renewals);
        m.hours[name] = Hour{Frac(1) - all_fail, office, office * held};
    }
    m.wait = d.tries * d.timeout_s;
    m.cost = d.workers * need.worker_price;
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.timeout_s < 1 || d.timeout_s > 60 || d.tries < 1 || d.tries > 6 || d.workers < 1 || d.workers > 5000) return {{"design", false}};
    Result m = simulate(need, d);
    bool success = true, office = true, workers = true;
    for (auto& [name, hour] : m.hours) {
        success = success && hour.success >= Frac(need.success.at(name), 100);
        office = office && hour.office <= Frac(need.office_rps);
        workers = workers && hour.busy <= Frac(80 * d.workers, 100);
    }
    return {{"success", success}, {"wait", m.wait <= need.wait_s}, {"office", office}, {"workers", workers}, {"cost", m.cost <= need.budget}};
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
    Need n{j.num("renewals"), j.num("wait_s"), j.num("office_rps"), j.num("worker_price"), j.num("budget"), {}, {}};
    for (string hour : {"calm", "slow"}) {
        for (const Json& row : j.get("answers").list(hour)) n.answers[hour].push_back({row.at(0).num(), row.at(1).num()});
        n.success[hour] = j.get("success").num(hour);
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
        cout << "{\"timeout_s\": " << d->timeout_s << ", \"tries\": " << d->tries << ", \"workers\": " << d->workers << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
