#include <bits/stdc++.h>
using namespace std;

class Line;

struct Ticket {
    virtual ~Ticket() = default;
    virtual bool validOn(const Line* line) const = 0;
};

class Station {
    string label;
    vector<Line*> links;
    friend class Line;

public:
    explicit Station(const string& name) : label(name) {}
    string name() const { return label; }
    vector<Line*> lines() const { return links; }
};

class Line {
    string label;
    vector<Station*> stops;

public:
    explicit Line(const string& name) : label(name) {}
    string name() const { return label; }
    bool addStation(Station* station) {
        if (find(stops.begin(), stops.end(), station) != stops.end()) return false;
        stops.push_back(station);
        station->links.push_back(this);
        return true;
    }
    bool removeStation(Station* station) {
        auto it = find(stops.begin(), stops.end(), station);
        if (it == stops.end()) return false;
        stops.erase(it);
        station->links.erase(find(station->links.begin(), station->links.end(), this));
        return true;
    }
    vector<Station*> stations() const { return stops; }
};

class Planner {
    struct Ride {
        Line* line;
        int before, changes; // before: the place of the ride before it, or -1
    };

    // Every line that can be used, fewest changes first, then by the names on the way.
    static vector<Ride> rides(Station* start, const Ticket& ticket) {
        vector<Ride> all;
        set<Line*> seen;
        auto board = [&](const vector<Station*>& stations, int before) {
            map<string, Line*> fresh;
            for (Station* s : stations)
                for (Line* line : s->lines())
                    if (!seen.count(line) && ticket.validOn(line)) {
                        seen.insert(line);
                        fresh[line->name()] = line;
                    }
            int changes = before < 0 ? 0 : all[before].changes + 1;
            for (const auto& f : fresh) all.push_back({f.second, before, changes});
        };
        board({start}, -1);
        for (size_t i = 0; i < all.size(); i++) board(all[i].line->stations(), (int)i);
        return all;
    }

public:
    vector<Line*> route(Station* start, Station* end, const Ticket& ticket) const {
        vector<Line*> trip;
        if (start == end) return trip;
        auto all = rides(start, ticket);
        for (int i = 0; i < (int)all.size(); i++) {
            auto stops = all[i].line->stations();
            if (find(stops.begin(), stops.end(), end) == stops.end()) continue;
            for (int r = i; r >= 0; r = all[r].before) trip.push_back(all[r].line);
            reverse(trip.begin(), trip.end());
            break;
        }
        return trip;
    }
    vector<Station*> reach(Station* start, int changes, const Ticket& ticket) const {
        map<string, Station*> found;
        for (const Ride& ride : rides(start, ticket))
            if (ride.changes <= changes)
                for (Station* s : ride.line->stations())
                    if (s != start) found[s->name()] = s;
        vector<Station*> sorted;
        for (const auto& f : found) sorted.push_back(f.second);
        return sorted;
    }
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
