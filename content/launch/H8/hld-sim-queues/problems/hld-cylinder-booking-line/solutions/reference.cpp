#include <bits/stdc++.h>
using namespace std;

// The day on the phone. Every name is the one in the statement.
struct Need {
    vector<long long> calls;  // callers in each minute
    long long per_worker, limit, max_refused, worker_price, line_price, budget;
};

struct Design {
    long long workers, queue_limit;
};

struct Result {
    long long refused = 0, wait = 0, cost = 0;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The agents and the queue, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    long long callers = accumulate(need.calls.begin(), need.calls.end(), 0LL), price = LLONG_MAX;
    optional<Design> best;
    for (long long workers = 1; workers <= 100; workers++) {
        long long low = 1, high = 501;  // the shortest queue that refuses few enough; 501 is none
        while (low < high) {
            long long middle = (low + high) / 2;
            if (simulate(need, {workers, middle}).refused * 100 <= need.max_refused * callers) high = middle;
            else low = middle + 1;
        }
        if (low == 501) continue;
        Design design{workers, low};
        Result m = simulate(need, design);
        if (m.wait <= need.limit && m.cost < price) price = m.cost, best = design;
    }
    if (price > need.budget) return nullopt;
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// One day on the phone: callers refused, the longest wait of a caller who joined, and the price.
Result simulate(const Need& need, const Design& design) {
    Result m;
    long long can = design.workers * need.per_worker, waiting = 0;
    for (long long calls : need.calls) {
        long long joined = min(calls, design.queue_limit - waiting);
        m.refused += calls - joined;
        waiting += joined;
        if (waiting > 0) m.wait = max(m.wait, (waiting - 1) / can);  // the last caller in the queue
        waiting -= min(waiting, can);
    }
    m.cost = design.workers * need.worker_price + design.queue_limit * need.line_price;
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.workers < 1 || d.workers > 100 || d.queue_limit < 1 || d.queue_limit > 500) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"refused", m.refused * 100 <= need.max_refused * accumulate(need.calls.begin(), need.calls.end(), 0LL)},
        {"wait", m.wait <= need.limit},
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
    Need n{{}, j.num("per_worker"), j.num("limit"), j.num("max_refused"), j.num("worker_price"), j.num("line_price"), j.num("budget")};
    for (const Json& calls : j.list("calls")) n.calls.push_back(calls.num());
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
        cout << "{\"workers\": " << d->workers << ", \"queue_limit\": " << d->queue_limit << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
