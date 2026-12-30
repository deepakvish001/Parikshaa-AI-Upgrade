#include <bits/stdc++.h>
using namespace std;

// The three days and their limits. Every name is the one in the statement.
struct Need {
    map<string, vector<long long>> days;  // "normal", "festival" and "outage": the calls of each slot
    map<string, long long> lost_limit;    // for the same three names
    long long per_server, zones, cut_at, quota, price, budget;
};

struct Design {
    long long target, least, hold;
};

// One day: the lost calls, the largest fleet, and the sum of the fleet over its slots.
struct Day {
    long long lost = 0, largest = 0, total = 0;
};

struct Result {
    map<string, Day> days;  // "normal", "festival" and "outage"
    long long cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// One rule for all three days, or nullopt when no rule holds every need.
optional<Design> rule(const Need& need) {
    // the fleet of each slot that the rule asks for without its least
    auto asked = [&](const vector<long long>& calls, long long target, int hold) {
        long long full = target * need.per_server;
        vector<long long> fleet(calls.size());
        for (int i = 0; i < (int)calls.size(); i++)
            for (int j = max(0, i - 1 - hold); j < i; j++) fleet[i] = max(fleet[i], (calls[j] * 100 + full - 1) / full);
        return fleet;
    };
    auto total = [](const vector<long long>& fleet, long long least) {
        long long sum = 0;
        for (long long n : fleet) sum += max(n, least);
        return sum;
    };
    // do all three days hold with this least?
    auto keeps = [&](map<string, vector<long long>>& fleets, long long least) {
        for (auto& [day, calls] : need.days) {
            long long lost = 0;
            for (size_t i = 0; i < calls.size(); i++) {
                long long live = max(fleets[day][i], least);
                if (day == "outage" && (long long)i == need.cut_at) live -= (live + need.zones - 1) / need.zones;
                lost += max(0LL, calls[i] - live * need.per_server);
            }
            if (lost > need.lost_limit.at(day)) return false;
        }
        return true;
    };

    optional<Design> best;
    long long room = need.budget / need.price, fewest = LLONG_MAX;
    for (long long target = 10; target <= 100; target++) {
        for (int hold = 0; hold <= 8; hold++) {
            map<string, vector<long long>> fleets;
            long long largest = 0;
            for (auto& [day, calls] : need.days) {
                fleets[day] = asked(calls, target, hold);
                largest = max(largest, *max_element(fleets[day].begin(), fleets[day].end()));
            }
            if (largest > need.quota || total(fleets["normal"], 1) > room) break;  // a longer hold only adds servers
            long long low = 1, high = min(200LL, need.quota);
            if (!keeps(fleets, high)) continue;
            while (low < high) {
                long long middle = (low + high) / 2;
                if (keeps(fleets, middle)) high = middle;
                else low = middle + 1;
            }
            long long sum = total(fleets["normal"], low);
            if (sum <= room && sum < fewest) fewest = sum, best = Design{target, low, hold};
        }
    }
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// The three days under this rule.
Result simulate(const Need& need, const Design& design) {
    Result m;
    long long full = design.target * need.per_server;
    for (auto& [name, calls] : need.days) {
        Day day;
        vector<long long> want;
        for (long long i = 0; i < (long long)calls.size(); i++) {
            long long fleet = design.least;
            for (long long j = max(0LL, i - 1 - design.hold); j < i; j++) fleet = max(fleet, want[j]);
            long long live = fleet;
            if (name == "outage" && i == need.cut_at) live -= (fleet + need.zones - 1) / need.zones;
            day.lost += max(0LL, calls[i] - live * need.per_server);
            day.largest = max(day.largest, fleet);
            day.total += fleet;
            want.push_back((calls[i] * 100 + full - 1) / full);
        }
        m.days[name] = day;
    }
    m.cost = m.days["normal"].total * need.price;
    return m;
}

// Each need with true when this rule holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.target < 10 || d.target > 100 || d.least < 1 || d.least > 200 || d.hold < 0 || d.hold > 8) return {{"design", false}};
    Result m = simulate(need, d);
    vector<pair<string, bool>> held;
    long long largest = 0;
    for (string day : {"normal", "festival", "outage"}) {
        held.push_back({day, m.days[day].lost <= need.lost_limit.at(day)});
        largest = max(largest, m.days[day].largest);
    }
    held.push_back({"quota", largest <= need.quota});
    held.push_back({"cost", m.cost <= need.budget});
    return held;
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
    Need n{{}, {}, j.num("per_server"), j.num("zones"), j.num("cut_at"), j.num("quota"), j.num("price"), j.num("budget")};
    for (const string& day : j.get("days").names) {
        for (const Json& calls : j.get("days").list(day)) n.days[day].push_back(calls.num());
        n.lost_limit[day] = j.get("lost_limit").num(day);
    }
    return n;
}

int main() {
    string line;
    getline(cin, line);
    for (int t = stoi(line); t > 0; t--) {
        getline(cin, line);
        Need need = read(Json::read(line));
        optional<Design> d = rule(need);
        if (!d) {
            cout << "null\nno design\n";
            continue;
        }
        cout << "{\"target\": " << d->target << ", \"least\": " << d->least << ", \"hold\": " << d->hold << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
