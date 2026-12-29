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
    long long base, perKm;

public:
    PerKm(long long base, long long perKm) : base(base), perKm(perKm) {}
    long long price(const Ride& ride) const override { return base + ride.km * perKm; }
};

class PerMinute : public Fare {
    long long perMinute, least;

public:
    PerMinute(long long perMinute, long long least) : perMinute(perMinute), least(least) {}
    long long price(const Ride& ride) const override { return max(least, ride.minutes * perMinute); }
};

class Surge : public Fare {
    shared_ptr<Fare> fare;
    long long percent;

public:
    Surge(shared_ptr<Fare> fare, long long percent) : fare(move(fare)), percent(percent) {}
    long long price(const Ride& ride) const override {
        long long inner = fare->price(ride);
        return inner + inner * percent / 100;
    }
};

class Capped : public Fare {
    shared_ptr<Fare> fare;
    long long most;

public:
    Capped(shared_ptr<Fare> fare, long long most) : fare(move(fare)), most(most) {}
    long long price(const Ride& ride) const override { return min(most, fare->price(ride)); }
};

class HoursBetween : public Condition {
    int start, end;

public:
    HoursBetween(int start, int end) : start(start), end(end) {}
    bool matches(const Ride& ride) const override {
        if (start < end) return start <= ride.hour && ride.hour < end;
        return ride.hour >= start || ride.hour < end;
    }
};

class LongerThan : public Condition {
    int km;

public:
    explicit LongerThan(int km) : km(km) {}
    bool matches(const Ride& ride) const override { return ride.km > km; }
};

class FareDesk {
    struct Rule {
        string name;
        shared_ptr<Condition> condition;
        shared_ptr<Fare> fare;
    };
    shared_ptr<Fare> usual;
    vector<Rule> rules;

    Rule* seek(const string& name) {
        for (Rule& rule : rules) if (rule.name == name) return &rule;
        return nullptr;
    }

public:
    explicit FareDesk(shared_ptr<Fare> usual) : usual(move(usual)) {}
    void addRule(const string& name, shared_ptr<Condition> condition, shared_ptr<Fare> fare) {
        Rule rule{name, move(condition), move(fare)};
        if (Rule* old = seek(name)) *old = rule;
        else rules.push_back(rule);
    }
    bool dropRule(const string& name) {
        Rule* rule = seek(name);
        if (!rule) return false;
        rules.erase(rules.begin() + (rule - rules.data()));
        return true;
    }
    bool capRule(const string& name, long long most) {
        Rule* rule = seek(name);
        if (!rule) return false;
        rule->fare = make_shared<Capped>(rule->fare, most);
        return true;
    }
    string charge(const Ride& ride) const {
        for (const Rule& rule : rules)
            if (rule.condition->matches(ride)) return rule.name + " " + to_string(rule.fare->price(ride));
        return "usual " + to_string(usual->price(ride));
    }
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
