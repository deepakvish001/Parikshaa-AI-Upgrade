#include <bits/stdc++.h>
using namespace std;

class Route {
    vector<string> names;

public:
    explicit Route(const vector<string>& stops) : names(stops) {}
    vector<string> stops() const { return names; }
    Route withStop(const string& stop) const {
        vector<string> longer = names;
        longer.push_back(stop);
        return Route(longer);
    }
    Route reversed() const { return Route(vector<string>(names.rbegin(), names.rend())); }
    bool operator==(const Route& other) const { return names == other.names; }
    size_t hash() const {
        size_t h = names.size();
        for (const string& name : names) h = h * 31 + std::hash<string>{}(name);
        return h;
    }
};

// ---- The program around your classes. ----
struct RouteHash {
    size_t operator()(const Route& route) const { return route.hash(); }
};

int main() {
    int q, k;
    cin >> q;
    map<string, shared_ptr<Route>> routes;
    unordered_map<Route, int, RouteHash> fares;
    vector<string> buffer;
    while (q--) {
        string command, id, other, word;
        cin >> command;
        if (command == "fares") {
            cout << fares.size() << "\n";
            continue;
        }
        cin >> id;
        if (command == "make") {
            cin >> k;
            buffer.assign(k, "");
            for (string& stop : buffer) cin >> stop;
            routes[id] = make_shared<Route>(buffer);
        } else if (command == "extend") {
            cin >> other >> word;
            routes[id] = make_shared<Route>(routes[other]->withStop(word));
        } else if (command == "back") {
            cin >> other;
            routes[id] = make_shared<Route>(routes[other]->reversed());
        } else if (command == "stops") {
            vector<string> stops = routes[id]->stops();
            for (size_t i = 0; i < stops.size(); i++) cout << (i ? " " : "") << stops[i];
            cout << "\n";
        } else if (command == "same") {
            cin >> other;
            cout << (*routes[id] == *routes[other] ? "yes" : "no") << "\n";
        } else if (command == "fare") {
            cin >> k;
            fares.insert_or_assign(*routes[id], k);
        } else {
            auto found = fares.find(*routes[id]);
            cout << (found == fares.end() ? "none" : to_string(found->second)) << "\n";
        }
    }
}
