#include <bits/stdc++.h>
using namespace std;

const vector<long long> PERIODS = {0, 10, 60, 1440};  // minutes, by mode; 0 is live

// Every name is the one in the statement.
struct Feature {
    long long events, scan_s, run_price, stale_min, exact;
};

struct Need {
    long long worker_eps, batch_price, live_price, stream_price, budget;
    vector<Feature> features;
};

struct Design {
    array<int, 5> modes;  // f1 to f5
    long long batch_workers, live_workers;
};

struct Run {
    long long period, stale_min, end;  // end: worker-seconds until this run ends
};

struct Result {
    vector<Run> runs;  // of the batch features, at midnight
    long long work = 0, events = 0, cost = 0;
    bool late_slips = false;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The design to rent, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    auto up = [](long long a, long long b) { return (a + b - 1) / b; };
    optional<Design> best;
    long long price = LLONG_MAX;
    for (int code = 0; code < 1024; code++) {  // two bits for the mode of each feature
        array<int, 5> modes{};
        long long work = 0, events = 0, batch = 0, shortest = 1440;
        bool fits = true;
        for (int i = 0; i < 5 && fits; i++) {
            const Feature& f = need.features[i];
            int mode = modes[i] = code >> 2 * (4 - i) & 3;
            if (mode == 0) {
                events += f.events;
                fits = f.exact == 0;
                continue;
            }
            fits = PERIODS[mode] < f.stale_min;
            if (!fits) break;
            work += f.scan_s;
            shortest = min(shortest, PERIODS[mode]);
            batch = max(batch, up(work, 60 * (f.stale_min - PERIODS[mode])));
        }
        batch = max(batch, up(work, 60 * shortest));
        long long live = up(events * 100, 70 * need.worker_eps);
        if (!fits || batch > 200 || live > 200) continue;
        Design design{modes, batch, live};
        long long cost = simulate(need, design).cost;
        if (cost < price) price = cost, best = design;
    }
    if (price > need.budget) return nullopt;
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// The midnight runs, the live load and the cost of a day.
Result simulate(const Need& need, const Design& d) {
    Result m;
    m.cost = d.batch_workers * need.batch_price + d.live_workers * need.live_price;
    for (int i = 0; i < 5; i++) {
        const Feature& f = need.features[i];
        long long period = PERIODS[d.modes[i]];
        if (period == 0) {
            m.events += f.events;
            m.late_slips = m.late_slips || f.exact == 1;
            continue;
        }
        m.work += f.scan_s;
        m.runs.push_back({period, f.stale_min, m.work});
        m.cost += 1440 / period * f.run_price;
    }
    if (m.runs.size() < 5) m.cost += need.stream_price;
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    auto inside = [](long long x, long long high) { return 0 <= x && x <= high; };
    bool is_design = inside(d.batch_workers, 200) && inside(d.live_workers, 200);
    for (int mode : d.modes) is_design = is_design && inside(mode, 3);
    if (!is_design) return {{"design", false}};
    Result m = simulate(need, d);
    // a run ends after work / batch seconds: both sides are multiplied by batch, so all numbers stay whole
    long long batch = d.batch_workers, shortest = m.runs.empty() ? 0 : 1440;
    bool some = batch > 0 || m.runs.empty(), fresh = some;
    for (auto& [period, stale_min, end] : m.runs) {
        fresh = fresh && end <= (stale_min - period) * 60 * batch;
        shortest = min(shortest, period);
    }
    return {
        {"fresh", fresh},
        {"done", some && m.work <= shortest * 60 * batch},
        {"live", m.events * 100 <= 70 * d.live_workers * need.worker_eps},
        {"exact", !m.late_slips},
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
    Need n{j.num("worker_eps"), j.num("batch_price"), j.num("live_price"), j.num("stream_price"), j.num("budget"), {}};
    for (const Json& f : j.list("features")) n.features.push_back({f.num("events"), f.num("scan_s"), f.num("run_price"), f.num("stale_min"), f.num("exact")});
    return n;
}

string json(const Design& d) {
    string out = "{";
    for (int i = 0; i < 5; i++) out += "\"f" + to_string(i + 1) + "\": " + to_string(d.modes[i]) + ", ";
    return out + "\"batch_workers\": " + to_string(d.batch_workers) + ", \"live_workers\": " + to_string(d.live_workers) + "}";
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
        cout << json(*d) << "\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
