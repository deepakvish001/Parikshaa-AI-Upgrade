#include <bits/stdc++.h>
using namespace std;

struct Clock {
    virtual ~Clock() = default;
    virtual int now() const = 0;
    virtual void advance(int minutes) = 0;
};

struct Alarm {
    virtual ~Alarm() = default;
    virtual void wakeAt(int minute) = 0;
    virtual void off() = 0;
    virtual int takeRings() = 0;
};

const int DAY = 1440;

class WallClock : public Clock {
    int time;

public:
    explicit WallClock(int start) : time(start) {}
    int now() const override { return time; }
    void advance(int minutes) override { time = (time + minutes) % DAY; }
};

class AlarmClock : public Clock, public Alarm {
    int time, wake = 0, rung = 0;
    bool isSet = false;

public:
    explicit AlarmClock(int start) : time(start) {}
    int now() const override { return time; }
    void advance(int minutes) override {
        int first = (wake - time - 1 + DAY) % DAY + 1;
        if (isSet && minutes >= first) rung += 1 + (minutes - first) / DAY;
        time = (time + minutes) % DAY;
    }
    void wakeAt(int minute) override {
        wake = minute;
        isSet = true;
    }
    void off() override { isSet = false; }
    int takeRings() override { return exchange(rung, 0); }
};

class House {
    vector<shared_ptr<Clock>> clocks;
    vector<shared_ptr<Alarm>> alarms;

public:
    void addClock(shared_ptr<Clock> clock) { clocks.push_back(move(clock)); }
    void addAlarm(shared_ptr<Alarm> alarm) { alarms.push_back(move(alarm)); }
    void advance(int minutes) {
        for (auto& clock : clocks) clock->advance(minutes);
    }
    vector<int> times() const {
        vector<int> result;
        for (const auto& clock : clocks) result.push_back(clock->now());
        return result;
    }
    int rings() {
        int sum = 0;
        for (auto& alarm : alarms) sum += alarm->takeRings();
        return sum;
    }
};

// ---- The program around your classes. ----
class SlowClock : public Clock {
    int time;

public:
    explicit SlowClock(int start) : time(start) {}
    int now() const override { return time; }
    void advance(int minutes) override { time = (time + minutes / 2) % 1440; }
};

class DoorBell : public Alarm {
public:
    int pressed = 0;
    void wakeAt(int) override {}
    void off() override {}
    int takeRings() override { return exchange(pressed, 0); }
};

int main() {
    int q, n;
    cin >> q;
    House house;
    map<string, shared_ptr<Clock>> clocks;
    map<string, shared_ptr<Alarm>> alarms;
    map<string, shared_ptr<DoorBell>> bells;
    while (q--) {
        string word, name, where;
        cin >> word;
        if (word == "wall") { cin >> name >> n; house.addClock(clocks[name] = make_shared<WallClock>(n)); }
        else if (word == "slow") { cin >> name >> n; house.addClock(clocks[name] = make_shared<SlowClock>(n)); }
        else if (word == "bell") {
            cin >> name;
            bells[name] = make_shared<DoorBell>();
            house.addAlarm(alarms[name] = bells[name]);
        }
        else if (word == "alarm") {
            cin >> name >> n >> where;
            auto both = make_shared<AlarmClock>(n);
            clocks[name] = both;
            alarms[name] = both;
            if (where != "alarms") house.addClock(both);
            if (where != "clocks") house.addAlarm(both);
        }
        else if (word == "press") { cin >> name; bells[name]->pressed++; }
        else if (word == "wake") { cin >> name >> n; alarms[name]->wakeAt(n); }
        else if (word == "off") { cin >> name; alarms[name]->off(); }
        else if (word == "move") { cin >> name >> n; clocks[name]->advance(n); }
        else if (word == "now") { cin >> name; cout << clocks[name]->now() << "\n"; }
        else if (word == "advance") { cin >> n; house.advance(n); }
        else if (word == "times") {
            string line;
            for (int time : house.times()) line += (line.empty() ? "" : " ") + to_string(time);
            cout << (line.empty() ? "-" : line) << "\n";
        }
        else cout << house.rings() << "\n";
    }
}
