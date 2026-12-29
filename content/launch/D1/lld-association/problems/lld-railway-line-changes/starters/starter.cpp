#include <bits/stdc++.h>
using namespace std;

class Line;

struct Ticket {
    virtual ~Ticket() = default;
    virtual bool validOn(const Line* line) const = 0;
};

class Station {
public:
    explicit Station(const string& name) {} // TODO
    string name() const { return ""; }
    vector<Line*> lines() const { return {}; }
};

class Line {
public:
    explicit Line(const string& name) {}
    string name() const { return ""; }
    bool addStation(Station* station) { return false; }
    bool removeStation(Station* station) { return false; }
    vector<Station*> stations() const { return {}; }
};

class Planner {
public:
    vector<Line*> route(Station* start, Station* end, const Ticket& ticket) const { return {}; }
    vector<Station*> reach(Station* start, int changes, const Ticket& ticket) const { return {}; }
};

// ---- The program around your classes. ----
struct BanList : Ticket {
    set<string> banned;
    bool validOn(const Line* line) const override { return !banned.count(line->name()); }
};

struct City {
    map<string, Line> lines;
    map<string, Station> stations;
    BanList ticket;
    Line* line(const string& name) { return &lines.try_emplace(name, name).first->second; }
    Station* station(const string& name) { return &stations.try_emplace(name, name).first->second; }
};

template <class T>
void show(const vector<T*>& list) {
    if (list.empty()) cout << "-";
    for (size_t i = 0; i < list.size(); i++) cout << (i ? " " : "") << list[i]->name();
    cout << "\n";
}

int main() {
    Planner planner;
    map<string, City> cities;
    City* city = &cities["main"];
    int q;
    cin >> q;
    while (q--) {
        string what, a, b;
        cin >> what >> a;
        if (what == "map") city = &cities[a];
        else if (what == "ban") city->ticket.banned.insert(a);
        else if (what == "allow") city->ticket.banned.erase(a);
        else if (what == "stations") show(city->line(a)->stations());
        else if (what == "lines") show(city->station(a)->lines());
        else {
            cin >> b;
            if (what == "add") cout << (city->line(a)->addStation(city->station(b)) ? "yes" : "no") << "\n";
            else if (what == "remove") cout << (city->line(a)->removeStation(city->station(b)) ? "yes" : "no") << "\n";
            else if (what == "route") show(planner.route(city->station(a), city->station(b), city->ticket));
            else show(planner.reach(city->station(a), stoi(b), city->ticket));
        }
    }
}
