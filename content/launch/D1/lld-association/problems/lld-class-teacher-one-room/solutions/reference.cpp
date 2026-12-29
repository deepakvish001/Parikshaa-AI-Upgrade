#include <bits/stdc++.h>
using namespace std;

class Room;

class Teacher {
    string label;
    Room* mine = nullptr;

public:
    explicit Teacher(const string& name) : label(name) {}
    string name() const { return label; }
    Room* room() const { return mine; }
    bool take(Room* room);
    bool leave();
};

class Room {
    string label;
    Teacher* mine = nullptr;

public:
    explicit Room(const string& name) : label(name) {}
    string name() const { return label; }
    Teacher* teacher() const { return mine; }
    bool assign(Teacher* teacher);
    bool clear();
};

bool Teacher::take(Room* room) {
    if (mine == room) return false;
    leave();
    mine = room;
    room->assign(this);
    return true;
}

bool Teacher::leave() {
    if (!mine) return false;
    Room* old = mine;
    mine = nullptr;
    old->clear();
    return true;
}

bool Room::assign(Teacher* teacher) {
    if (mine == teacher) return false;
    clear();
    mine = teacher;
    teacher->take(this);
    return true;
}

bool Room::clear() {
    if (!mine) return false;
    Teacher* old = mine;
    mine = nullptr;
    old->leave();
    return true;
}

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
