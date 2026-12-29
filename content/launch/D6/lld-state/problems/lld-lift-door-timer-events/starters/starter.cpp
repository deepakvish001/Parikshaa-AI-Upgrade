#include <bits/stdc++.h>
using namespace std;

struct Motor {
    virtual ~Motor() = default;
    virtual void open() = 0;
    virtual void close() = 0;
    virtual void stop() = 0;
};

struct Timer {
    virtual ~Timer() = default;
    virtual int after(int seconds) = 0;
};

class LiftDoor {
public:
    LiftDoor(Motor& motor, Timer& timer, int travel, int hold) {} // TODO: the door, and a class for each state
    void call() {}
    void close() {}
    void block() {}
    void clear() {}
    void reset() {}
    void timeUp(int number) {}
    string state() const { return ""; }
};

// ---- The program around your classes. ----
struct World {
    int time = 0, number = 0;
    set<tuple<int, int, string>> timers;
    map<string, shared_ptr<LiftDoor>> doors;

    void pass(int seconds) {
        int end = time + seconds;
        while (!timers.empty() && get<0>(*timers.begin()) <= end) {
            auto [when, id, who] = *timers.begin();
            timers.erase(timers.begin());
            time = when;
            doors[who]->timeUp(id);
        }
        time = end;
    }
};

struct LoggedMotor : Motor {
    World& world;
    string log;
    explicit LoggedMotor(World& world) : world(world) {}
    void add(const string& word) { log += (log.empty() ? "" : " ") + word + "@" + to_string(world.time); }
    void open() override { add("open"); }
    void close() override { add("close"); }
    void stop() override { add("stop"); }
};

struct WorldTimer : Timer {
    World& world;
    string who;
    WorldTimer(World& world, const string& who) : world(world), who(who) {}
    int after(int seconds) override {
        world.timers.insert({world.time + seconds, ++world.number, who});
        return world.number;
    }
};

int main() {
    int q, travel, hold;
    cin >> q;
    World world;
    map<string, shared_ptr<LoggedMotor>> motors;
    map<string, shared_ptr<WorldTimer>> clocks;
    while (q--) {
        string name, who;
        cin >> name >> who;
        if (name == "wait") { world.pass(stoi(who)); continue; }
        if (name == "door") {
            cin >> travel >> hold;
            motors[who] = make_shared<LoggedMotor>(world);
            clocks[who] = make_shared<WorldTimer>(world, who);
            world.doors[who] = make_shared<LiftDoor>(*motors[who], *clocks[who], travel, hold);
            continue;
        }
        LiftDoor& door = *world.doors[who];
        if (name == "motor") {
            string& log = motors[who]->log;
            cout << (log.empty() ? "-" : log) << "\n";
            log.clear();
        }
        else if (name == "state") cout << door.state() << "\n";
        else if (name == "call") door.call();
        else if (name == "close") door.close();
        else if (name == "block") door.block();
        else if (name == "clear") door.clear();
        else door.reset();
    }
}
