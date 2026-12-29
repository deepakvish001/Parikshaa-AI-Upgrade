#include <bits/stdc++.h>
using namespace std;

struct LiftView {
    int id, floor;
    vector<int> stops;
};

struct Dispatcher {
    virtual ~Dispatcher() = default;
    virtual int choose(int floor, vector<LiftView>& views) = 0;
};

class NearestLift : public Dispatcher {
public:
    int choose(int floor, vector<LiftView>& views) override {
        auto key = [&](const LiftView& v) { return make_pair(abs(v.floor - floor), v.id); };
        return min_element(views.begin(), views.end(), [&](auto& a, auto& b) { return key(a) < key(b); })->id;
    }
};

class LeastBusy : public Dispatcher {
public:
    int choose(int floor, vector<LiftView>& views) override {
        auto key = [&](const LiftView& v) { return make_tuple(v.stops.size(), abs(v.floor - floor), v.id); };
        return min_element(views.begin(), views.end(), [&](auto& a, auto& b) { return key(a) < key(b); })->id;
    }
};

class Car {
    LiftView now;
    bool working = true;

public:
    explicit Car(int id) : now{id, 0, {}} {}
    int id() const { return now.id; }
    bool inService() const { return working; }
    bool goesTo(int floor) const { return std::count(now.stops.begin(), now.stops.end(), floor) > 0; }
    void add(int floor) { now.stops.push_back(floor); }
    LiftView view() const { return now; }
    vector<int> leave() {
        working = false;
        return exchange(now.stops, {});
    }
    void comeBack() { working = true; }
    bool tick() {
        if (now.stops.empty()) return false;
        int goal = now.stops.front();
        now.floor += (goal > now.floor) - (goal < now.floor);
        if (now.floor != goal) return false;
        now.stops.erase(now.stops.begin());
        return true;
    }
};

class LiftBank {
    vector<Car> cars;
    int top;
    shared_ptr<Dispatcher> dispatcher;

    Car* find(int id) { return id < 1 || id > (int)cars.size() ? nullptr : &cars[id - 1]; }

public:
    LiftBank(int count, int top, shared_ptr<Dispatcher> dispatcher) : top(top), dispatcher(move(dispatcher)) {
        for (int id = 1; id <= count; id++) cars.emplace_back(id);
    }
    void setDispatcher(shared_ptr<Dispatcher> next) { dispatcher = move(next); }
    int call(int floor) {
        if (floor < 0 || floor > top) return 0;
        for (const Car& car : cars)
            if (car.goesTo(floor)) return car.id();
        vector<LiftView> seen = views();
        if (seen.empty()) return 0;
        Car* car = find(dispatcher->choose(floor, seen));
        if (!car || !car->inService()) return 0;
        car->add(floor);
        return car->id();
    }
    vector<int> tick() {
        vector<int> done;
        for (Car& car : cars)
            if (car.tick()) done.push_back(car.id());
        return done;
    }
    vector<int> takeOut(int id) {
        vector<int> answers;
        Car* car = find(id);
        if (!car || !car->inService()) return answers;
        for (int floor : car->leave()) answers.push_back(call(floor));
        return answers;
    }
    bool putBack(int id) {
        Car* car = find(id);
        if (!car || car->inService()) return false;
        car->comeBack();
        return true;
    }
    vector<LiftView> views() const {
        vector<LiftView> all;
        for (const Car& car : cars)
            if (car.inService()) all.push_back(car.view());
        return all;
    }
};

// ---- The program around your classes. ----
class Turns : public Dispatcher {
    int last = 0;

public:
    int choose(int, vector<LiftView>& views) override {
        int next = views[0].id;
        for (int i = (int)views.size() - 1; i >= 0; i--)
            if (views[i].id > last) next = views[i].id;
        return last = next;
    }
};

class Last : public Dispatcher {
public:
    int choose(int, vector<LiftView>& views) override {
        int id = views.back().id;
        views.clear();
        return id;
    }
};

class Fixed : public Dispatcher {
    int id;

public:
    explicit Fixed(int id) : id(id) {}
    int choose(int, vector<LiftView>&) override { return id; }
};

string text(const vector<int>& items, const string& between) {
    string line;
    for (int x : items) line += (line.empty() ? "" : between) + to_string(x);
    return line.empty() ? "-" : line;
}

shared_ptr<Dispatcher> readRule() {
    string kind;
    cin >> kind;
    if (kind == "nearest") return make_shared<NearestLift>();
    if (kind == "busy") return make_shared<LeastBusy>();
    if (kind == "turns") return make_shared<Turns>();
    if (kind == "last") return make_shared<Last>();
    int id;
    cin >> id;
    return make_shared<Fixed>(id);
}

int main() {
    cin.tie(nullptr);
    int q, a, b;
    cin >> q;
    LiftBank bank(1, 1, nullptr);
    while (q--) {
        string name;
        cin >> name;
        if (name == "bank") { cin >> a >> b; bank = LiftBank(a, b, make_shared<NearestLift>()); }
        else if (name == "rule") bank.setDispatcher(readRule());
        else if (name == "call") { cin >> a; cout << bank.call(a) << "\n"; }
        else if (name == "tick") {
            vector<int> done;
            for (cin >> a; a > 0; a--)
                for (int id : bank.tick()) done.push_back(id);
            cout << text(done, " ") << "\n";
        }
        else if (name == "out") { cin >> a; cout << text(bank.takeOut(a), " ") << "\n"; }
        else if (name == "back") { cin >> a; cout << (bank.putBack(a) ? "yes" : "no") << "\n"; }
        else {
            string line;
            for (const LiftView& v : bank.views())
                line += (line.empty() ? "" : " ") + to_string(v.id) + "@" + to_string(v.floor) + ":" + text(v.stops, ",");
            cout << (line.empty() ? "-" : line) << "\n";
        }
    }
}
