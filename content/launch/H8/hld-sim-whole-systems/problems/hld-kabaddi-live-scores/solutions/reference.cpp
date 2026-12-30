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

// What the service must carry. Every name is the one in the statement.
struct Need {
    long long viewers, joiners, late_s, burst, answers, edge_ops, edge_conns, origin_ops, edge_price, origin_price, budget;
};

struct Design {
    long long push, every, keep, edges, origins;
};

struct Result {
    bool edge_ok, origin_ok;
    Frac late;
    long long cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The design to rent, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    long long phones = need.viewers + need.joiners;
    Frac edge_power(80 * need.edge_ops, 100), origin_power(80 * need.origin_ops, 100);
    // push: the whole burst sent in time, and a connection for each phone
    long long edges = max((Frac(phones * need.burst, need.late_s) / edge_power).up(), Frac(phones, need.edge_conns).up());
    long long origins = 1 + (Frac(edges * need.answers * need.burst) / origin_power).up();
    vector<Design> designs = {{1, 1, 0, edges, origins}};
    // poll: every split of the seconds that a score may be late
    for (long long every = 1; every <= need.late_s; every++) {
        long long keep = need.late_s - every;
        Frac load(phones, every);
        edges = (load / edge_power).up();
        if (keep > 0) load = min(load, Frac(edges * need.answers, keep));
        designs.push_back({0, every, keep, edges, 1 + (load / origin_power).up()});
    }
    optional<Design> best;
    long long price = need.budget + 1;
    for (const Design& design : designs) {
        long long cost = design.edges * need.edge_price + design.origins * need.origin_price;
        if (design.edges <= 500 && design.origins <= 50 && cost < price) price = cost, best = design;
    }
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// The seconds of the raid. Loads and rooms are operations a second of all servers together, as exact fractions.
Result simulate(const Need& need, const Design& d) {
    long long phones = need.viewers + need.joiners;
    Frac edge_room(80 * d.edges * need.edge_ops, 100);
    Frac origin_room(80 * (d.origins - 1) * need.origin_ops, 100);
    Frac origin_load;
    Result m;
    if (d.push) {
        m.edge_ok = phones <= d.edges * need.edge_conns;
        origin_load = Frac(d.edges * need.answers * need.burst);
        m.late = Frac(phones * need.burst) / edge_room;
    } else {
        Frac asked(phones, d.every);
        m.edge_ok = asked <= edge_room;
        origin_load = d.keep == 0 ? asked : min(asked, Frac(d.edges * need.answers, d.keep));
        m.late = Frac(d.every + d.keep);
    }
    m.origin_ok = origin_load <= origin_room;
    m.cost = d.edges * need.edge_price + d.origins * need.origin_price;
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    auto inside = [](long long x, long long low, long long high) { return low <= x && x <= high; };
    bool is_design = inside(d.push, 0, 1) && inside(d.every, 1, 60) && inside(d.keep, 0, 60) && inside(d.edges, 1, 500) && inside(d.origins, 2, 50);
    if (!is_design) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"edge", m.edge_ok},
        {"origin", m.origin_ok},
        {"fresh", m.late <= Frac(need.late_s)},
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
    return {j.num("viewers"), j.num("joiners"), j.num("late_s"), j.num("burst"), j.num("answers"), j.num("edge_ops"),
            j.num("edge_conns"), j.num("origin_ops"), j.num("edge_price"), j.num("origin_price"), j.num("budget")};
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
        cout << "{\"push\": " << d->push << ", \"every\": " << d->every << ", \"keep\": " << d->keep
             << ", \"edges\": " << d->edges << ", \"origins\": " << d->origins << "}" << "\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
