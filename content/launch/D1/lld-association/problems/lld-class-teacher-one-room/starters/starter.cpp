#include <bits/stdc++.h>
using namespace std;

class Room;

class Teacher {
public:
    explicit Teacher(const string& name) {} // TODO
    string name() const { return ""; }
    Room* room() const { return nullptr; }
    bool take(Room* room) { return false; }
    bool leave() { return false; }
};

class Room {
public:
    explicit Room(const string& name) {}
    string name() const { return ""; }
    Teacher* teacher() const { return nullptr; }
    bool assign(Teacher* teacher) { return false; }
    bool clear() { return false; }
};

// ---- The program around your classes. ----
int main() {
    map<string, Teacher> teachers;
    map<string, Room> rooms;
    auto teacher = [&](const string& name) { return &teachers.try_emplace(name, name).first->second; };
    auto room = [&](const string& name) { return &rooms.try_emplace(name, name).first->second; };
    int q;
    cin >> q;
    while (q--) {
        string what, a, b;
        cin >> what >> a;
        if (what == "room") {
            Room* r = teacher(a)->room();
            cout << (r ? r->name() : "-") << "\n";
        } else if (what == "teacher") {
            Teacher* t = room(a)->teacher();
            cout << (t ? t->name() : "-") << "\n";
        } else {
            bool done;
            if (what == "take") { cin >> b; done = teacher(a)->take(room(b)); }
            else if (what == "assign") { cin >> b; done = room(a)->assign(teacher(b)); }
            else done = what == "leave" ? teacher(a)->leave() : room(a)->clear();
            cout << (done ? "yes" : "no") << "\n";
        }
    }
}
