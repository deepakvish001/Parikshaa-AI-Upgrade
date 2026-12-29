#include <bits/stdc++.h>
using namespace std;

class Room {
    long long length, width;
    bool standing = true;

public:
    const string name;
    Room(const string& name, long long length, long long width) : length(length), width(width), name(name) {}
    long long area() const { return length * width; }
    void widen(long long metres) { width += metres; }
    void pullDown() { standing = false; }
    bool isStanding() const { return standing; }
};

class House {
public:
    bool addRoom(const string& name, long long length, long long width) { return false; } // TODO
    shared_ptr<Room> room(const string& name) const { return nullptr; }
    long long area() const { return 0; }
    bool removeRoom(const string& name) { return false; }
    void pullDown() {}
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    House houses[2];
    shared_ptr<Room> held;
    while (q--) {
        string name, which, roomName;
        cin >> name;
        if (name == "look") {
            cout << (!held ? "nowhere" : held->isStanding() ? "standing" : "gone") << "\n";
            continue;
        }
        cin >> which;
        House& h = houses[which == "b"];
        if (name == "area") { cout << h.area() << "\n"; continue; }
        if (name == "down") { h.pullDown(); continue; }
        cin >> roomName;
        if (name == "add") {
            long long length, width;
            cin >> length >> width;
            cout << (h.addRoom(roomName, length, width) ? "yes" : "no") << "\n";
        } else if (name == "remove") {
            cout << (h.removeRoom(roomName) ? "yes" : "no") << "\n";
        } else {
            long long metres = 0;
            if (name == "widen") cin >> metres;
            auto room = h.room(roomName);
            if (!room) { cout << "none\n"; continue; }
            if (name == "widen") room->widen(metres);
            else held = room;
            cout << room->area() << "\n";
        }
    }
}
