#include <bits/stdc++.h>
using namespace std;

struct Aircraft {
    virtual ~Aircraft() = default;
    virtual string name() const = 0;
    virtual int need() const = 0;
    virtual void onCleared() = 0;
};

struct Tower {
    virtual ~Tower() = default;
    virtual string request(Aircraft& aircraft) = 0;
    virtual bool release(const string& name) = 0;
    virtual bool cancel(const string& name) = 0;
};

class Plane : public Aircraft {
public:
    Plane(const string& name, int fuel, Tower& tower) {} // TODO
    string name() const override { return ""; }
    int need() const override { return 0; }
    void onCleared() override {}
    void burn(int minutes) {}
    string land() { return ""; }
    bool leave() { return false; }
    bool divert() { return false; }
    string state() const { return ""; }
};

// The program keeps every aircraft alive to the end.
class ControlTower : public Tower {
public:
    string request(Aircraft& aircraft) override { return ""; }
    bool release(const string& name) override { return false; }
    bool cancel(const string& name) override { return false; }
    string onRunway() const { return ""; }
    vector<string> waiting() const { return {}; }
};

// ---- The program around your classes. ----
struct Drone : Aircraft {
    string id;
    int level;
    Tower& tower;
    Drone(const string& name, int need, Tower& tower) : id(name), level(need), tower(tower) {}
    string name() const override { return id; }
    int need() const override { return level; }
    void onCleared() override {
        cout << id << " in and out\n";
        tower.release(id);
    }
};

int main() {
    map<string, ControlTower> towers;
    map<string, shared_ptr<Plane>> planes;
    map<string, shared_ptr<Drone>> drones;
    int q;
    cin >> q;
    while (q--) {
        string c, name, t;
        int x;
        cin >> c >> name;
        bool isPlane = planes.count(name) > 0;
        if (c == "plane") { cin >> x >> t; planes[name] = make_shared<Plane>(name, x, towers[t]); }
        else if (c == "drone") { cin >> x >> t; drones[name] = make_shared<Drone>(name, x, towers[t]); }
        else if (c == "land") {
            string answer = isPlane ? planes[name]->land() : drones[name]->tower.request(*drones[name]);
            cout << answer << "\n";
        } else if (c == "divert") {
            bool ok = isPlane ? planes[name]->divert() : drones[name]->tower.cancel(name);
            cout << (ok ? "yes" : "no") << "\n";
        } else if (c == "leave") {
            bool ok = planes[name]->leave();
            cout << (ok ? "yes" : "no") << "\n";
        } else if (c == "burn") { cin >> x; planes[name]->burn(x); }
        else if (c == "raise") { cin >> x; drones[name]->level = x; }
        else if (c == "state") cout << planes[name]->state() << "\n";
        else {
            string on = towers[name].onRunway(), line;
            for (const auto& w : towers[name].waiting()) line += " " + w;
            cout << (on.empty() ? "-" : on) << " |" << (line.empty() ? " -" : line) << "\n";
        }
    }
}
