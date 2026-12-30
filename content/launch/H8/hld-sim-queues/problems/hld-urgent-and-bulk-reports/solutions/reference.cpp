#include <bits/stdc++.h>
using namespace std;

// The morning of the lab. Every name is the one in the statement.
struct Need {
    vector<pair<long long, long long>> arrivals;  // for each minute: urgent, bundles
    long long bulk_work, open_time, urgent_limit, bulk_limit, urgent_price, shared_price, budget;
};

struct Design {
    long long urgent_only, shared, piece;
};

struct Result {
    long long urgent = 0, bulk = 0, cost = 0;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The workers and the size of a piece, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    const int rows = need.arrivals.size();
    // hands that the urgent reports need at least: all that come in minutes a to b must be sent in b - a + limit minutes
    long long hands = 0, bundles = 0;
    int first = rows, last = 0;  // minutes with a bundle
    for (int a = 0; a < rows; a++) {
        long long total = 0;
        for (int b = a; b < rows; b++) {
            total += need.arrivals[b].first;
            long long minutes = b - a + need.urgent_limit;
            hands = max(hands, (total + minutes - 1) / minutes);
        }
        if (need.arrivals[a].second == 0) continue;
        bundles += need.arrivals[a].second;
        first = min(first, a);
        last = a;
    }

    vector<array<long long, 3>> pairs;
    for (long long lone = 0; lone <= 30; lone++) {
        for (long long shared = 1; shared <= 30; shared++) {
            long long cost = lone * need.urgent_price + shared * need.shared_price;
            if (cost <= need.budget && lone + shared >= hands) pairs.push_back({cost, lone, shared});
        }
    }
    sort(pairs.begin(), pairs.end());
    for (auto [cost, lone, shared] : pairs) {
        for (long long piece = need.bulk_work; piece > 0; piece--) {
            long long parts = (need.bulk_work + piece - 1) / piece, work = bundles * (need.bulk_work + parts * need.open_time);
            if (bundles > 0 && shared * (last - first + need.bulk_limit) < work) break;  // smaller pieces only add more opening
            Design design{lone, shared, piece};
            auto held = report(need, design);
            if (all_of(held.begin(), held.end(), [](auto& row) { return row.second; })) return design;
        }
    }
    return nullopt;
}

// ---- The simulator. The judge runs your design in the same one. ----
// The whole morning with this design: the slowest urgent report, the slowest piece, and the price.
Result simulate(const Need& need, const Design& design) {
    Result m;
    deque<long long> urgent;                 // minutes of arrival
    deque<pair<long long, long long>> bulk;  // minute of arrival, length
    map<long long, long long> back;          // minute: shared workers who are free again then
    long long free = design.shared, rows = need.arrivals.size();
    for (long long minute = 0; minute < rows || !urgent.empty() || !bulk.empty(); minute++) {
        free += back[minute];
        if (minute < rows) {
            auto [reports, bundles] = need.arrivals[minute];
            urgent.insert(urgent.end(), reports, minute);
            for (long long i = 0; i < bundles; i++)
                for (long long left = need.bulk_work; left > 0; left -= design.piece) bulk.push_back({minute, min(left, design.piece)});
        }
        long long taken = min((long long)urgent.size(), design.urgent_only + free);
        for (long long i = 0; i < taken; i++) {
            m.urgent = max(m.urgent, minute + 1 - urgent.front());
            urgent.pop_front();
        }
        long long helping = max(0LL, taken - design.urgent_only);  // shared workers on urgent reports
        free -= helping;
        back[minute + 1] += helping;
        for (; free > 0 && !bulk.empty(); free--) {
            auto [came, length] = bulk.front();
            bulk.pop_front();
            long long done = minute + need.open_time + length;
            back[done]++;
            m.bulk = max(m.bulk, done - came);
        }
    }
    m.cost = design.urgent_only * need.urgent_price + design.shared * need.shared_price;
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.urgent_only < 0 || d.urgent_only > 30 || d.shared < 1 || d.shared > 30 || d.piece < 1 || d.piece > 30) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"urgent", m.urgent <= need.urgent_limit},
        {"bulk", m.bulk <= need.bulk_limit},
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
    Need n{{}, j.num("bulk_work"), j.num("open_time"), j.num("urgent_limit"), j.num("bulk_limit"), j.num("urgent_price"), j.num("shared_price"), j.num("budget")};
    for (const Json& row : j.list("arrivals")) n.arrivals.push_back({row.at(0).num(), row.at(1).num()});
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
        cout << "{\"urgent_only\": " << d->urgent_only << ", \"shared\": " << d->shared << ", \"piece\": " << d->piece << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
