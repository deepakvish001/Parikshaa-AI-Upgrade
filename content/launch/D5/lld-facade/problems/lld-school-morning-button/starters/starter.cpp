#include <bits/stdc++.h>
using namespace std;

class Gates {
    string school;

public:
    bool opened = false;
    explicit Gates(string school) : school(move(school)) {}
    bool isOpen() const { return opened; }
    void open() {
        opened = true;
        cout << school << " gates open\n";
    }
};

class Lights {
    string school;

public:
    set<int> lit;
    explicit Lights(string school) : school(move(school)) {}
    bool isOn(int room) const { return lit.count(room) > 0; }
    void on(int room) {
        lit.insert(room);
        cout << school << " light " << room << "\n";
    }
};

class Bell {
    string school;

public:
    explicit Bell(string school) : school(move(school)) {}
    void ring(int times) { cout << school << " bell " << times << "\n"; }
};

class SchoolMorning {
public:
    SchoolMorning(Gates& gates, Lights& lights, Bell& bell, int rooms) {} // TODO
    int start() { return 0; }
};

// ---- The program around your classes. ----
struct School {
    Gates gates;
    Lights lights;
    Bell bell;
    SchoolMorning morning;
    School(const string& name, int rooms)
        : gates(name), lights(name), bell(name), morning(gates, lights, bell, rooms) {}
};

int main() {
    int q, number;
    cin >> q;
    map<string, unique_ptr<School>> schools;
    while (q--) {
        string command, name;
        cin >> command >> name;
        if (command == "school") {
            cin >> number;
            schools[name] = make_unique<School>(name, number);
            continue;
        }
        School& s = *schools[name];
        if (command == "start") {
            int lit = s.morning.start();
            cout << name << " lit " << lit << "\n";
        } else if (command == "guard") {
            s.gates.opened = true;
        } else if (command == "hand") {
            cin >> number;
            if (!s.lights.lit.erase(number)) s.lights.lit.insert(number);
        } else {
            s.gates.opened = false;
            s.lights.lit.clear();
        }
    }
}
