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

// Every name is the one in the statement.
struct Group {
    long long visits, limit_ms;
    long long north, south, edge;  // round trips in ms
};

struct Need {
    long long calls, files, server_rps, work_ms, file_trips, call_trips, home_trips, between_ms;
    long long server_price, region_price, cdn_price, budget;
    vector<Group> groups;
};

struct Design {
    int home, cdn;
    long long north, south;  // servers
    array<int, 3> sent;      // group_1, group_2, group_3: the region of each group
};

struct Result {
    array<Frac, 2> busy;             // of each region
    array<optional<Frac>, 3> times;  // of a visit of each group; empty: not served
    long long cost;
};

// Both are written out below your functions.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The fewest servers with which this region serves the groups sent to it in time, or nullopt when no number does.
optional<long long> serversFor(const Need& need, int home, int cdn, int region, const array<int, 3>& sent) {
    long long load = 0;
    Frac most(70, 100);
    for (int i = 0; i < 3; i++) {
        if (sent[i] != region) continue;
        const Group& g = need.groups[i];
        load += g.visits * (need.calls + (cdn ? 0 : need.files));
        long long trip = region ? g.south : g.north;
        long long left = g.limit_ms - need.call_trips * trip - need.file_trips * (cdn ? g.edge : trip);
        if (region != home) left -= need.home_trips * need.between_ms;
        if (left <= need.work_ms) return nullopt;
        most = min(most, Frac(left - need.work_ms, left));
    }
    long long count = (Frac(load) / (most * Frac(need.server_rps))).up();
    if (count > 100) return nullopt;
    return count;
}

// The design to rent, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    optional<Design> best;
    long long price = LLONG_MAX;
    for (int bits = 0; bits < 32; bits++) {
        int home = bits & 1, cdn = bits >> 1 & 1;
        array<int, 3> sent{bits >> 2 & 1, bits >> 3 & 1, bits >> 4 & 1};
        auto north = serversFor(need, home, cdn, 0, sent), south = serversFor(need, home, cdn, 1, sent);
        if (!north || !south) continue;
        Design design{home, cdn, *north, *south, sent};
        long long cost = simulate(need, design).cost;
        if (cost < price) price = cost, best = design;
    }
    if (price > need.budget) return nullopt;
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// How busy each region is, the time of a visit of each group and the cost.
Result simulate(const Need& need, const Design& d) {
    long long servers[] = {d.north, d.south};
    long long a_visit = need.calls + (d.cdn ? 0 : need.files);
    Result m;
    m.cost = d.cdn * need.cdn_price;
    for (int region = 0; region < 2; region++) {
        long long load = 0, room = servers[region] * need.server_rps;
        for (int i = 0; i < 3; i++)
            if (d.sent[i] == region) load += need.groups[i].visits * a_visit;
        m.busy[region] = room > 0 ? Frac(load, room) : Frac(load > 0 ? 1 : 0);
        m.cost += servers[region] * need.server_price;
        if (servers[region] > 0 || d.home == region) m.cost += need.region_price;
    }
    for (int i = 0; i < 3; i++) {
        const Group& g = need.groups[i];
        Frac busy = m.busy[d.sent[i]];
        if (busy >= Frac(1)) continue;
        long long trip = d.sent[i] ? g.south : g.north;
        long long trips = need.file_trips * (d.cdn ? g.edge : trip) + need.call_trips * trip;
        if (d.sent[i] != d.home) trips += need.home_trips * need.between_ms;
        m.times[i] = Frac(trips) + Frac(need.work_ms) / (Frac(1) - busy);
    }
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    auto inside = [](long long x, long long high) { return 0 <= x && x <= high; };
    bool is_design = inside(d.home, 1) && inside(d.cdn, 1) && inside(d.north, 100) && inside(d.south, 100);
    for (int region : d.sent) is_design = is_design && inside(region, 1);
    if (!is_design) return {{"design", false}};
    Result m = simulate(need, d);
    auto served = [&](int i) { return m.times[i] && *m.times[i] <= Frac(need.groups[i].limit_ms); };
    return {
        {"group_1", served(0)},
        {"group_2", served(1)},
        {"group_3", served(2)},
        {"busy", max(m.busy[0], m.busy[1]) <= Frac(70, 100)},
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
    Need n{j.num("calls"), j.num("files"), j.num("server_rps"), j.num("work_ms"),
           j.num("file_trips"), j.num("call_trips"), j.num("home_trips"), j.num("between_ms"),
           j.num("server_price"), j.num("region_price"), j.num("cdn_price"), j.num("budget"), {}};
    for (const Json& g : j.list("groups")) n.groups.push_back({g.num("visits"), g.num("limit_ms"), g.num("north"), g.num("south"), g.num("edge")});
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
        cout << "{\"home\": " << d->home << ", \"cdn\": " << d->cdn << ", \"north\": " << d->north << ", \"south\": " << d->south
             << ", \"group_1\": " << d->sent[0] << ", \"group_2\": " << d->sent[1] << ", \"group_3\": " << d->sent[2] << "}" << "\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
