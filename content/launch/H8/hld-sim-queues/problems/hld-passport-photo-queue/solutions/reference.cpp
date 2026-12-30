#include <bits/stdc++.h>
using namespace std;

// The day and its limits. Every name is the one in the statement.
struct Need {
    vector<long long> arrivals;  // photos that come in each slot
    long long per_worker, limit, shift, licences, worker_price, extra_price, budget;
};

struct Design {
    long long workers, extra, start;
};

struct Result {
    long long oldest = 0, left = 0, cost = 0;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The workers and the shift, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    const long long slots = need.arrivals.size();
    // a queue longer than the photos of the last limit + 1 slots holds one that is too old
    vector<long long> room(slots);
    for (long long t = 0; t < slots - 1; t++)
        for (long long came = max(0LL, t - need.limit); came <= t; came++) room[t] += need.arrivals[came];

    auto holds = [&](long long workers, long long extra, long long start) {
        long long queue = 0;
        for (long long t = 0; t < slots; t++) {
            long long there = start <= t && t < start + need.shift ? workers + extra : workers;
            queue = max(0LL, queue + need.arrivals[t] - there * need.per_worker);
            if (queue > room[t]) return false;
        }
        return true;
    };

    optional<Design> best;
    long long most = min(60LL, need.licences), price = LLONG_MAX;
    for (long long start = 0; start < slots; start++) {
        long long extra = most;
        for (long long workers = 1; workers <= min(most, need.budget / need.worker_price); workers++) {
            if (!holds(workers, extra, start)) continue;
            while (extra > 0 && holds(workers, extra - 1, start)) extra--;
            long long cost = workers * need.worker_price + extra * need.extra_price;
            if (workers + extra <= need.licences && cost < price) price = cost, best = Design{workers, extra, start};
            if (extra == 0) break;
        }
    }
    if (price > need.budget) return nullopt;
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// One day with these workers: the greatest age at a count, what is left at the end, and the price.
Result simulate(const Need& need, const Design& design) {
    Result m;
    deque<pair<long long, long long>> queue;  // slot and photos, the oldest in front
    for (long long t = 0; t < (long long)need.arrivals.size(); t++) {
        if (need.arrivals[t] > 0) queue.push_back({t, need.arrivals[t]});
        bool shift = design.start <= t && t < design.start + need.shift;
        long long can = (design.workers + (shift ? design.extra : 0)) * need.per_worker;
        while (!queue.empty() && can > 0) {
            long long& photos = queue.front().second;
            long long done = min(can, photos);
            can -= done;
            photos -= done;
            if (photos == 0) queue.pop_front();
        }
        if (!queue.empty()) m.oldest = max(m.oldest, t - queue.front().first);
    }
    for (auto [slot, photos] : queue) m.left += photos;
    m.cost = design.workers * need.worker_price + design.extra * need.extra_price;
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.workers < 1 || d.workers > 60 || d.extra < 0 || d.extra > 60 || d.start < 0 || d.start > 47) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"oldest", m.oldest <= need.limit},
        {"closing", m.left == 0},
        {"licences", d.workers + d.extra <= need.licences},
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
    Need n{{}, j.num("per_worker"), j.num("limit"), j.num("shift"), j.num("licences"), j.num("worker_price"), j.num("extra_price"), j.num("budget")};
    for (const Json& photos : j.list("arrivals")) n.arrivals.push_back(photos.num());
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
        cout << "{\"workers\": " << d->workers << ", \"extra\": " << d->extra << ", \"start\": " << d->start << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
