#include <bits/stdc++.h>
using namespace std;

struct Design {
    long long busy_servers, quiet_servers, hot_days, backup_every;
};

// The app as it is. Every name is the one in the statement.
struct Need {
    long long busy_hours, busy_rate, quiet_rate, server_rps, gb_a_day, kept_days, opens, slow_percent, backup_days, lose_hours;
    long long server_hour, cold_gb, hot_gb, fetch, backup_price, max_changes;
    Design now;                               // today's design
    vector<pair<long long, long long>> ages;  // rows of days, percent
};

struct Result {
    bool door;
    long long slow, bill;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The new design, or nullopt when no design holds every need.
optional<Design> trim(const Need& need) {
    array<long long, 4> now{need.now.busy_servers, need.now.quiet_servers, need.now.hot_days, need.now.backup_every};
    auto with = [&](int place, long long value) {
        auto d = now;
        d[place] = value;
        return Design{d[0], d[1], d[2], d[3]};
    };
    long long old = simulate(need, need.now).bill, room = 70 * need.server_rps;
    vector<vector<long long>> tries = {
        {1 + (need.busy_rate * 100 + room - 1) / room},
        {1 + (need.quiet_rate * 100 + room - 1) / room},
        {},
        {need.lose_hours},
    };
    for (auto [days, percent] : need.ages) tries[2].push_back(days);
    struct Saving {
        long long rupees;
        int place;
        long long value;
    };
    vector<Saving> savings;
    for (int place = 0; place < 4; place++) {
        Saving best{0, place, now[place]};
        for (long long value : tries[place]) {
            Design design = with(place, value);
            auto held = report(need, design);
            if (held.size() < 5 || !held[0].second || !held[1].second || !held[2].second) continue;  // a promise is broken
            long long saved = old - simulate(need, design).bill;
            if (saved > best.rupees) best = {saved, place, value};
        }
        savings.push_back(best);
    }
    stable_sort(savings.begin(), savings.end(), [](auto& a, auto& b) { return a.rupees > b.rupees; });
    for (int i = 0; i < need.max_changes; i++) now[savings[i].place] = savings[i].value;
    Design design{now[0], now[1], now[2], now[3]};
    for (auto& [name, ok] : report(need, design))
        if (!ok) return nullopt;
    return design;
}

// ---- The simulator. The judge runs your design in the same one. ----
// Whether the servers left after a loss carry the load, the slow opens and the month's bill. All whole numbers.
Result simulate(const Need& need, const Design& d) {
    long long busy = d.busy_servers, quiet = d.quiet_servers;
    long long room = 70 * need.server_rps;  // what one server may carry, times 100
    Result m;
    m.door = busy > 1 && quiet > 1 && need.busy_rate * 100 <= (busy - 1) * room && need.quiet_rate * 100 <= (quiet - 1) * room;
    long long hot = min(d.hot_days, need.kept_days), fast = 0;
    for (auto [days, percent] : need.ages)
        if (days <= hot) fast = max(fast, percent);
    m.slow = 100 - fast;
    long long hours = busy * need.busy_hours + quiet * (24 - need.busy_hours);
    long long backups = (24 * need.backup_days + d.backup_every - 1) / d.backup_every;
    m.bill = hours * 30 * need.server_hour + need.gb_a_day * (hot * need.hot_gb + (need.kept_days - hot) * need.cold_gb);
    m.bill += need.opens * m.slow / 100 * need.fetch + backups * need.backup_price;
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    auto inside = [](long long x, long long low, long long high) { return low <= x && x <= high; };
    bool is_design = inside(d.busy_servers, 1, 500) && inside(d.quiet_servers, 1, 500) && inside(d.hot_days, 0, 365) && inside(d.backup_every, 1, 24);
    if (!is_design) return {{"design", false}};
    Result m = simulate(need, d);
    const Design& now = need.now;
    int changes = (d.busy_servers != now.busy_servers) + (d.quiet_servers != now.quiet_servers) + (d.hot_days != now.hot_days) + (d.backup_every != now.backup_every);
    return {
        {"door", m.door},
        {"photos", m.slow <= need.slow_percent},
        {"backups", d.backup_every <= need.lose_hours},
        {"changes", changes <= need.max_changes},
        {"cost", m.bill <= 2 * simulate(need, now).bill / 3},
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
    const Json& now = j.get("now");
    Need n{j.num("busy_hours"), j.num("busy_rate"), j.num("quiet_rate"), j.num("server_rps"), j.num("gb_a_day"),
           j.num("kept_days"), j.num("opens"), j.num("slow_percent"), j.num("backup_days"), j.num("lose_hours"),
           j.num("server_hour"), j.num("cold_gb"), j.num("hot_gb"), j.num("fetch"), j.num("backup_price"), j.num("max_changes"),
           {now.num("busy_servers"), now.num("quiet_servers"), now.num("hot_days"), now.num("backup_every")}, {}};
    for (const Json& row : j.list("ages")) n.ages.push_back({row.at(0).num(), row.at(1).num()});
    return n;
}

int main() {
    string line;
    getline(cin, line);
    for (int t = stoi(line); t > 0; t--) {
        getline(cin, line);
        Need need = read(Json::read(line));
        optional<Design> d = trim(need);
        if (!d) {
            cout << "null\nno design\n";
            continue;
        }
        cout << "{\"busy_servers\": " << d->busy_servers << ", \"quiet_servers\": " << d->quiet_servers
             << ", \"hot_days\": " << d->hot_days << ", \"backup_every\": " << d->backup_every << "}" << "\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
