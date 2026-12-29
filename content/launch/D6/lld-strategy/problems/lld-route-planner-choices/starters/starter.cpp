#include <bits/stdc++.h>
using namespace std;

struct Route {
    string name;
    int minutes = 0, rupees = 0, changes = 0;
};

struct RouteChoice {
    virtual ~RouteChoice() = default;
    virtual Route pick(vector<Route>& routes) const = 0;
};

class Fastest : public RouteChoice {
public:
    Route pick(vector<Route>& routes) const override { return {}; } // TODO
};

class Cheapest : public RouteChoice {
public:
    Route pick(vector<Route>& routes) const override { return {}; }
};

class FewestChanges : public RouteChoice {
public:
    Route pick(vector<Route>& routes) const override { return {}; }
};

class Planner {
public:
    explicit Planner(shared_ptr<RouteChoice> choice) {}
    bool addRoute(const Route& route) { return false; }
    bool closeRoute(const string& name) { return false; }
    void setChoice(shared_ptr<RouteChoice> choice) {}
    string best() const { return ""; }
};

// ---- The program around your classes. ----
class Within : public RouteChoice {
    int limit;

public:
    explicit Within(int limit) : limit(limit) {}
    Route pick(vector<Route>& routes) const override {
        Route best = routes[0];
        routes.erase(remove_if(routes.begin(), routes.end(), [&](const Route& r) { return r.rupees > limit; }),
                     routes.end());
        if (!routes.empty()) best = routes[0];
        for (const Route& r : routes) if (r.minutes < best.minutes) best = r;
        return best;
    }
};

int main() {
    int q;
    cin >> q;
    Planner planner(make_shared<Fastest>());
    while (q--) {
        string name, who;
        int a, b, c;
        cin >> name;
        if (name == "add") {
            cin >> who >> a >> b >> c;
            cout << (planner.addRoute(Route{who, a, b, c}) ? "added\n" : "taken\n");
        } else if (name == "close") {
            cin >> who;
            cout << (planner.closeRoute(who) ? "closed\n" : "unknown\n");
        }
        else if (name == "fastest") planner.setChoice(make_shared<Fastest>());
        else if (name == "cheapest") planner.setChoice(make_shared<Cheapest>());
        else if (name == "fewest") planner.setChoice(make_shared<FewestChanges>());
        else if (name == "within") { cin >> a; planner.setChoice(make_shared<Within>(a)); }
        else cout << planner.best() << "\n";
    }
}
