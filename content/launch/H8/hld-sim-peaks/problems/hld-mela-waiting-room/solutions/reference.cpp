#include <bits/stdc++.h>
using namespace std;

// The rush and its limits. Every name is the one in the statement.
struct Need {
    vector<long long> arrivals;  // people who come in minute 0, 1, 2 and so on
    long long stay, inside_calls, wait_calls, server_rpm, wait_limit, inside_max, price, budget;
};

struct Design {
    long long admit, servers;
};

struct Result {
    long long wait = 0, inside = 0, load = 0, cost = 0;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The waiting room and the servers, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    long long people = accumulate(need.arrivals.begin(), need.arrivals.end(), 0LL);
    long long minutes = need.arrivals.size() + need.wait_limit;
    long long slowest = (people + minutes - 1) / minutes;  // with fewer a minute, somebody waits too long
    long long fastest = min(2000LL, *max_element(need.arrivals.begin(), need.arrivals.end()));  // with more, the line is empty all the same
    optional<Design> best;
    for (long long admit = slowest; admit <= fastest; admit++) {
        Result rush = simulate(need, {admit, 1});
        if (rush.wait > need.wait_limit || rush.inside > need.inside_max) continue;
        long long servers = (rush.load * 100 + 80 * need.server_rpm - 1) / (80 * need.server_rpm);
        if (!best || servers < best->servers) best = Design{admit, servers};
    }
    if (!best || best->servers > 500 || best->servers * need.price > need.budget) return nullopt;
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// The rush with this waiting room: the longest wait, the most people inside, the highest load of a minute.
Result simulate(const Need& need, const Design& design) {
    Result m;
    deque<pair<long long, long long>> line;  // the minute they came, how many are left
    vector<long long> went;                  // how many went in during each minute
    long long waiting = 0, inside = 0, last = need.arrivals.size();
    for (long long minute = 0; minute < last || waiting > 0; minute++) {
        if (minute < last && need.arrivals[minute] > 0) {
            line.push_back({minute, need.arrivals[minute]});
            waiting += need.arrivals[minute];
        }
        long long go = min(design.admit, waiting);
        waiting -= go;
        went.push_back(go);
        inside += go - (minute >= need.stay ? went[minute - need.stay] : 0);
        while (go > 0) {
            auto& [came, left] = line.front();
            m.wait = max(m.wait, minute - came);
            long long take = min(go, left);
            left -= take;
            go -= take;
            if (left == 0) line.pop_front();
        }
        m.inside = max(m.inside, inside);
        m.load = max(m.load, inside * need.inside_calls + waiting * need.wait_calls);
    }
    m.cost = design.servers * need.price;
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.admit < 1 || d.admit > 2000 || d.servers < 1 || d.servers > 500) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"wait", m.wait <= need.wait_limit},
        {"inside", m.inside <= need.inside_max},
        {"servers", m.load * 100 <= 80 * d.servers * need.server_rpm},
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
    Need n{{}, j.num("stay"), j.num("inside_calls"), j.num("wait_calls"), j.num("server_rpm"), j.num("wait_limit"), j.num("inside_max"), j.num("price"), j.num("budget")};
    for (const Json& people : j.list("arrivals")) n.arrivals.push_back(people.num());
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
        cout << "{\"admit\": " << d->admit << ", \"servers\": " << d->servers << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
