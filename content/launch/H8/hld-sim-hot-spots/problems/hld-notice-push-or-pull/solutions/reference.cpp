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

struct Group {
    long long followers, accounts, posts;
};

// What the feed must carry. Every name is the one in the statement.
struct Need {
    long long users, opens, node_ops, read_ms, write_ms, open_ms, reach_s, worker_price, node_price, budget;
    vector<Group> groups;  // sizes rising
};

struct Design {
    long long line, workers, nodes;
};

struct Result {
    Frac busy;
    optional<Frac> open_ms;  // empty when the store cannot keep up
    optional<Frac> reach_s;  // empty when the store or the workers cannot keep up
    long long cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The design to rent, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    Frac pushes = 0;
    for (size_t pushed = 0; pushed <= need.groups.size(); pushed++) {  // so many of the smallest groups
        long long line = 0;
        if (pushed > 0) {
            const Group& last = need.groups[pushed - 1];
            line = last.followers;
            pushes = pushes + Frac(line * last.posts, 3600);
        }
        for (long long nodes = 1; nodes <= 100 && nodes * need.node_price <= need.budget; nodes++) {
            Design design{line, 0, nodes};
            Frac busy = simulate(need, design).busy;
            if (busy >= Frac(1)) continue;
            // What all workers must do in a second: the steady pushes, and the largest account in time.
            Frac wanted = pushes + Frac(line, need.reach_s);
            Frac speed = (Frac(1) - busy) * Frac(1000, need.write_ms);
            if (wanted > speed * Frac(500)) continue;
            design.workers = (wanted / speed).up();
            auto held = report(need, design);
            if (all_of(held.begin(), held.end(), [](auto& row) { return row.second; })) return design;
        }
    }
    return nullopt;
}

// ---- The simulator. The judge runs your design in the same one. ----
// The store, one opening of the app and the slowest push at the peak, in exact fractions.
Result simulate(const Need& need, const Design& d) {
    Frac pushes = 0, pulled = 0;
    long long largest = 0;
    for (auto [followers, accounts, posts] : need.groups) {
        if (followers <= d.line) {
            pushes = pushes + Frac(followers * posts, 3600);
            largest = followers;  // the sizes rise
        } else {
            pulled = pulled + Frac(followers * accounts, need.users);
        }
    }
    Frac lookups = Frac(1) + pulled;
    Result m;
    m.busy = (pushes + Frac(need.opens) * lookups) / Frac(d.nodes * need.node_ops);
    if (m.busy < Frac(1)) {
        Frac free = Frac(1) - m.busy;
        m.open_ms = Frac(need.read_ms) * lookups / free;
        Frac rate = Frac(d.workers * 1000, need.write_ms) * free;
        if (largest == 0) m.reach_s = Frac(0);
        else if (rate > pushes) m.reach_s = Frac(largest) / (rate - pushes);
    }
    m.cost = d.workers * need.worker_price + d.nodes * need.node_price;
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.line < 0 || d.line > 10000000 || d.workers < 0 || d.workers > 500 || d.nodes < 1 || d.nodes > 100) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"store", m.busy <= Frac(70, 100)},
        {"open_time", m.open_ms && *m.open_ms <= Frac(need.open_ms)},
        {"reach", m.reach_s && *m.reach_s <= Frac(need.reach_s)},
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
    Need n{j.num("users"), j.num("opens"), j.num("node_ops"), j.num("read_ms"), j.num("write_ms"), j.num("open_ms"), j.num("reach_s"), j.num("worker_price"), j.num("node_price"), j.num("budget"), {}};
    for (const Json& row : j.list("groups")) n.groups.push_back({row.at(0).num(), row.at(1).num(), row.at(2).num()});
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
        cout << "{\"line\": " << d->line << ", \"workers\": " << d->workers << ", \"nodes\": " << d->nodes << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
