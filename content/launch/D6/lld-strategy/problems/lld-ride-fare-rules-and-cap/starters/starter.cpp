#include <bits/stdc++.h>
using namespace std;

struct Ride {
    int km, minutes, hour;
    string area;
};

struct Fare {
    virtual ~Fare() = default;
    virtual long long price(const Ride& ride) const = 0;
};

struct Condition {
    virtual ~Condition() = default;
    virtual bool matches(const Ride& ride) const = 0;
};

class PerKm : public Fare {
public:
    PerKm(long long base, long long perKm) {} // TODO
    long long price(const Ride& ride) const override { return 0; }
};

class PerMinute : public Fare {
public:
    PerMinute(long long perMinute, long long least) {}
    long long price(const Ride& ride) const override { return 0; }
};

class Surge : public Fare {
public:
    Surge(shared_ptr<Fare> fare, long long percent) {}
    long long price(const Ride& ride) const override { return 0; }
};

class Capped : public Fare {
public:
    Capped(shared_ptr<Fare> fare, long long most) {}
    long long price(const Ride& ride) const override { return 0; }
};

class HoursBetween : public Condition {
public:
    HoursBetween(int start, int end) {}
    bool matches(const Ride& ride) const override { return false; }
};

class LongerThan : public Condition {
public:
    explicit LongerThan(int km) {}
    bool matches(const Ride& ride) const override { return false; }
};

class FareDesk {
public:
    explicit FareDesk(shared_ptr<Fare> usual) {}
    void addRule(const string& name, shared_ptr<Condition> condition, shared_ptr<Fare> fare) {}
    bool dropRule(const string& name) { return false; }
    bool capRule(const string& name, long long most) { return false; }
    string charge(const Ride& ride) const { return ""; }
};

// ---- The program around your classes. ----
class RoundUp : public Fare {
    shared_ptr<Fare> fare;
    long long step;

public:
    RoundUp(shared_ptr<Fare> fare, long long step) : fare(move(fare)), step(step) {}
    long long price(const Ride& ride) const override { return (fare->price(ride) + step - 1) / step * step; }
};

class InArea : public Condition {
    string area;

public:
    explicit InArea(const string& area) : area(area) {}
    bool matches(const Ride& ride) const override { return ride.area == area; }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Fare>> shelf;
    unique_ptr<FareDesk> desk;
    while (q--) {
        string word, name, kind, other;
        long long a, b;
        cin >> word;
        if (word == "fare") {
            cin >> name >> kind;
            shared_ptr<Fare> fare;
            if (kind == "km") { cin >> a >> b; fare = make_shared<PerKm>(a, b); }
            else if (kind == "minute") { cin >> a >> b; fare = make_shared<PerMinute>(a, b); }
            else {
                cin >> other >> a;
                if (kind == "surge") fare = make_shared<Surge>(shelf[other], a);
                else if (kind == "cap") fare = make_shared<Capped>(shelf[other], a);
                else fare = make_shared<RoundUp>(shelf[other], a);
            }
            shelf[name] = fare;
        } else if (word == "desk") {
            cin >> name;
            desk = make_unique<FareDesk>(shelf[name]);
        } else if (word == "rule") {
            cin >> name >> other >> kind;
            shared_ptr<Condition> condition;
            if (kind == "hours") { cin >> a >> b; condition = make_shared<HoursBetween>((int)a, (int)b); }
            else if (kind == "longer") { cin >> a; condition = make_shared<LongerThan>((int)a); }
            else { cin >> kind; condition = make_shared<InArea>(kind); }
            desk->addRule(name, condition, shelf[other]);
        } else if (word == "drop") {
            cin >> name;
            cout << (desk->dropRule(name) ? "dropped\n" : "unknown\n");
        } else if (word == "cap") {
            cin >> name >> a;
            cout << (desk->capRule(name, a) ? "capped\n" : "unknown\n");
        } else {
            Ride ride;
            cin >> ride.km >> ride.minutes >> ride.hour >> ride.area;
            cout << desk->charge(ride) << "\n";
        }
    }
}
