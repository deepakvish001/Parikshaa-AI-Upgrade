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
    string name_, state_ = "flying";
    int fuel;
    Tower& tower;

public:
    Plane(const string& name, int fuel, Tower& tower) : name_(name), fuel(fuel), tower(tower) {}
    string name() const override { return name_; }
    int need() const override { return max(0, 100 - fuel); }
    void onCleared() override { state_ = "runway"; }
    void burn(int minutes) { fuel = max(0, fuel - minutes); }
    string land() {
        string answer = tower.request(*this);
        if (answer == "wait") state_ = "waiting";
        return answer;
    }
    bool leave() {
        bool gone = tower.release(name_);
        if (gone) state_ = "parked";
        return gone;
    }
    bool divert() {
        bool gone = tower.cancel(name_);
        if (gone) state_ = "flying";
        return gone;
    }
    string state() const { return state_; }
};

// The program keeps every aircraft alive to the end.
class ControlTower : public Tower {
    Aircraft* runway = nullptr;
    vector<Aircraft*> line;

    vector<Aircraft*> inOrder() const {
        vector<Aircraft*> order = line;
        stable_sort(order.begin(), order.end(), [](const Aircraft* a, const Aircraft* b) { return a->need() > b->need(); });
        return order;
    }
    void giveRunway() {
        if (line.empty()) return;
        Aircraft* chosen = inOrder()[0];
        line.erase(find(line.begin(), line.end(), chosen));
        runway = chosen;
        chosen->onCleared();
    }

public:
    string request(Aircraft& aircraft) override {
        if (runway == &aircraft || find(line.begin(), line.end(), &aircraft) != line.end()) return "again";
        line.push_back(&aircraft);
        if (runway) return "wait";
        giveRunway();
        return "cleared";
    }
    bool release(const string& name) override {
        if (!runway || runway->name() != name) return false;
        runway = nullptr;
        giveRunway();
        return true;
    }
    bool cancel(const string& name) override {
        for (size_t i = 0; i < line.size(); i++)
            if (line[i]->name() == name) {
                line.erase(line.begin() + i);
                return true;
            }
        return false;
    }
    string onRunway() const { return runway ? runway->name() : ""; }
    vector<string> waiting() const {
        vector<string> names;
        for (const Aircraft* a : inOrder()) names.push_back(a->name());
        return names;
    }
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
