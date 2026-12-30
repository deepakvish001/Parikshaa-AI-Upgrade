#include <bits/stdc++.h>
using namespace std;

class Surge {
    int window, hold, step, cap;
    map<string, vector<string>> near;

    struct Ping {
        int at;
        optional<string> area;
    };

    struct Promise {
        int since, percent;
    };

    using Visit = pair<string, string>;  // area, rider

    map<string, int> price;
    map<string, Ping> cabs;   // the one ping that matters
    map<Visit, int> asked;    // the last time
    map<Visit, Promise> promised;

    // An area's own count twice and each neighbour's once.
    int mix(map<string, int>& own, const string& area) {
        int sum = 2 * own[area];
        for (const string& other : near[area]) sum += own[other];
        return sum;
    }

public:
    Surge(int window, int hold, int step, int cap, const map<string, vector<string>>& near)
        : window(window), hold(hold), step(step), cap(cap), near(near) {
        for (auto& [area, others] : near) price[area] = 100;
    }

    void ping(int now, int at, const string& cab, const optional<string>& area) {
        auto it = cabs.find(cab);
        if (it == cabs.end() || at >= it->second.at) cabs[cab] = {at, area};
    }

    int ask(int now, const string& area, const string& rider) {
        Visit visit{area, rider};
        asked[visit] = now;
        auto it = promised.find(visit);
        if (it == promised.end() || now >= it->second.since + hold) promised[visit] = {now, price[area]};
        return promised[visit].percent;
    }

    map<string, int> tick(int now) {
        map<string, int> riders, free;
        for (auto& [visit, time] : asked)
            if (time > now - window) riders[visit.first]++;
        for (auto& [cab, p] : cabs)
            if (p.at > now - window && p.area) free[*p.area]++;
        for (auto& [area, percent] : price) {
            int demand = mix(riders, area), supply = mix(free, area), target = 100;
            if (demand > supply) target = supply == 0 ? cap : min(cap, 100 * demand / supply);
            int distance = target - percent;
            int move = min(step, (abs(distance) + 1) / 2);
            percent += distance > 0 ? move : -move;
        }
        return price;
    }
};

// ---- The program around your class: it plays the riders and the slow network of the cabs. ----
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

int main() {
    int q;
    string line;
    cin >> q >> ws;
    getline(cin, line);
    Json set = Json::read(line);
    map<string, vector<string>> near;
    const Json& areas = set.get("near");
    for (const string& area : areas.names) {
        near[area] = {};
        for (const Json& other : areas.list(area)) near[area].push_back(other.text());
    }
    Surge surge((int)set.num("window"), (int)set.num("hold"), (int)set.num("step"), (int)set.num("cap"), near);
    for (int i = 1; i < q; i++) {
        string kind, area, who;
        int now, at;
        cin >> kind >> now;
        if (kind == "ping") {
            cin >> at >> who >> area;
            surge.ping(now, at, who, area == "-" ? nullopt : optional<string>(area));
        } else if (kind == "ask") {
            cin >> area >> who;
            cout << who << " " << surge.ask(now, area, who) << "\n";
        } else {
            cout << "tick " << now;
            for (auto& [name, percent] : surge.tick(now)) cout << " " << name << "=" << percent;
            cout << "\n";
        }
    }
}
