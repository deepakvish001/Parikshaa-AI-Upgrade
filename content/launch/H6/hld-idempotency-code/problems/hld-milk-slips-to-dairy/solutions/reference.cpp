#include <bits/stdc++.h>
using namespace std;

struct Crash {};

struct Slip {
    string slip, farmer;
    int litres;
};

// What the disk can save under a name.
using Value = variant<int, string, vector<string>, vector<Slip>, map<string, int>>;

class Disk {
    map<string, Value> values;

public:
    string plan;

    // The value saved under a name, with the type it was saved with, or nullopt: disk.get<int>("a name").
    template <class T>
    optional<T> get(const string& name) const {
        auto it = values.find(name);
        if (it == values.end()) return nullopt;
        return std::get<T>(it->second);
    }

    void save(const map<string, Value>& more) {
        string now = exchange(plan, "");
        if (now == "before") throw Crash();
        for (auto& [name, value] : more) values[name] = value;
        if (!now.empty()) throw Crash();
    }
};

class Centre {
    Disk& disk;

public:
    explicit Centre(Disk& disk) : disk(disk) {}

    void record(const string& slip, const string& farmer, int litres) {
        if (disk.get<int>("seen " + slip)) return;
        vector<Slip> all = waiting();
        all.push_back({slip, farmer, litres});
        disk.save({{"seen " + slip, 1}, {"total " + farmer, total(farmer) + litres}, {"waiting", all}});
    }

    vector<Slip> waiting() {
        return disk.get<vector<Slip>>("waiting").value_or(vector<Slip>());
    }

    void receipt(const string& slip) {
        vector<Slip> left;
        for (const Slip& w : waiting())
            if (w.slip != slip) left.push_back(w);
        disk.save({{"waiting", left}});
    }

    int total(const string& farmer) {
        return disk.get<int>("total " + farmer).value_or(0);
    }
};

class Office {
    Disk& disk;

public:
    explicit Office(Disk& disk) : disk(disk) {}

    void receive(const string& slip, const string& farmer, int litres) {
        if (disk.get<int>("got " + slip)) return;
        disk.save({{"got " + slip, 1}, {"total " + farmer, total(farmer) + litres}});
    }

    int total(const string& farmer) {
        return disk.get<int>("total " + farmer).value_or(0);
    }
};

// ---- The program around your classes. ----
// One server: its disk, its present object, and the crash that waits for it.
template <class T>
struct Side {
    Disk disk;
    optional<T> now;
    string when;
    int k = 0;  // 0: no crash waits

    Side() { now.emplace(disk); }

    // True when the call came to its end without a crash.
    template <class Action>
    bool call(Action action) {
        if (k > 0 && --k == 0) disk.plan = when;
        try {
            action(*now);
            if (!disk.plan.empty()) throw Crash();
            return true;
        } catch (const Crash&) {
            disk.plan = "";
            now.emplace(disk);
            return false;
        }
    }
};

int main() {
    Side<Centre> centre;
    Side<Office> office;
    vector<Slip> late;
    auto arrive = [&](const Slip& s, bool back) {
        if (office.call([&](Office& o) { o.receive(s.slip, s.farmer, s.litres); }) && back) centre.call([&](Centre& c) { c.receipt(s.slip); });
    };
    int q;
    cin >> q;
    while (q-- > 0) {
        string kind, name;
        cin >> kind >> name;
        if (kind == "milk") {
            string farmer;
            int litres;
            cin >> farmer >> litres;
            auto record = [&](Centre& c) { c.record(name, farmer, litres); };
            if (!centre.call(record)) centre.call(record);
        } else if (kind == "crash") {
            string when;
            int k;
            cin >> when >> k;
            if (name == "centre") centre.when = when, centre.k = k;
            else office.when = when, office.k = k;
        } else if (kind == "round") {
            for (const Slip& slip : exchange(late, {})) arrive(slip, true);
            size_t i = 0;
            for (const Slip& slip : vector<Slip>(centre.now->waiting())) {
                char fate = name[i++ % name.size()];
                for (int times = fate == 'x' ? 0 : fate == '2' ? 2 : 1; times > 0; times--) arrive(slip, fate != 'r');
                if (fate == 'l') late.push_back(slip);
            }
            cout << "waiting " << centre.now->waiting().size() << "\n";
        } else {
            cout << name << " " << centre.now->total(name) << " " << office.now->total(name) << "\n";
        }
    }
}
