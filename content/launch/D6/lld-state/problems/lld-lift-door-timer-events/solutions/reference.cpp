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

class LiftDoor;

struct DoorState {
    virtual ~DoorState() = default;
    virtual string name() const = 0;
    virtual void enter(LiftDoor&) {}
    virtual void call(LiftDoor&) {}
    virtual void close(LiftDoor&) {}
    virtual void block(LiftDoor&) {}
    virtual void clear(LiftDoor&) {}
    virtual void reset(LiftDoor&) {}
    virtual void timeUp(LiftDoor&) {}
};

class LiftDoor {
    static constexpr int NONE = -1;
    Timer& timer;
    bool blocked = false;
    int waited = NONE;
    shared_ptr<DoorState> now;

public:
    // For the states.
    Motor& motor;
    const int travel, hold;
    int interrupted = 0;
    void go(shared_ptr<DoorState> state) {
        waited = NONE;
        now = state;
        state->enter(*this);
    }
    void waitFor(int seconds) { waited = timer.after(seconds); }
    void standOpen();

    // The events. The copy keeps a state alive while it puts another one in its place.
    LiftDoor(Motor& motor, Timer& timer, int travel, int hold);
    void call() { auto same = now; same->call(*this); }
    void close() { auto same = now; same->close(*this); }
    void block() { blocked = true; auto same = now; same->block(*this); }
    void clear() { blocked = false; auto same = now; same->clear(*this); }
    void reset() { auto same = now; same->reset(*this); }
    void timeUp(int number) {
        if (number != waited) return;
        auto same = now;
        same->timeUp(*this);
    }
    string state() const { return now->name(); }
};

struct Alarm : DoorState {
    string name() const override { return "alarm"; }
    void reset(LiftDoor& door) override {
        door.interrupted = 0;
        door.standOpen();
    }
};

struct Opening : DoorState {
    string name() const override { return "opening"; }
    void enter(LiftDoor& door) override {
        door.motor.open();
        door.waitFor(door.travel);
    }
    void timeUp(LiftDoor& door) override {
        door.motor.stop();
        if (door.interrupted >= 3) door.go(make_shared<Alarm>());
        else door.standOpen();
    }
};

struct Closed : DoorState {
    string name() const override { return "closed"; }
    void enter(LiftDoor& door) override { door.interrupted = 0; }
    void call(LiftDoor& door) override { door.go(make_shared<Opening>()); }
};

struct Closing : DoorState {
    string name() const override { return "closing"; }
    void enter(LiftDoor& door) override {
        door.motor.close();
        door.waitFor(door.travel);
    }
    void call(LiftDoor& door) override { door.go(make_shared<Opening>()); }
    void block(LiftDoor& door) override {
        door.interrupted++;
        door.go(make_shared<Opening>());
    }
    void timeUp(LiftDoor& door) override {
        door.motor.stop();
        door.go(make_shared<Closed>());
    }
};

struct Held : DoorState {
    string name() const override { return "held"; }
    void clear(LiftDoor& door) override { door.standOpen(); }
};

struct Open : DoorState {
    string name() const override { return "open"; }
    void enter(LiftDoor& door) override { door.waitFor(door.hold); }
    void call(LiftDoor& door) override { door.waitFor(door.hold); }
    void close(LiftDoor& door) override { door.go(make_shared<Closing>()); }
    void block(LiftDoor& door) override { door.go(make_shared<Held>()); }
    void timeUp(LiftDoor& door) override { door.go(make_shared<Closing>()); }
};

LiftDoor::LiftDoor(Motor& motor, Timer& timer, int travel, int hold)
    : timer(timer), motor(motor), travel(travel), hold(hold) {
    go(make_shared<Closed>());
}

void LiftDoor::standOpen() {
    if (blocked) go(make_shared<Held>());
    else go(make_shared<Open>());
}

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
