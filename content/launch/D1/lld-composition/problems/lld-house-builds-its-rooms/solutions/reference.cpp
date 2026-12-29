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
    vector<shared_ptr<Room>> rooms;

public:
    bool addRoom(const string& name, long long length, long long width) {
        if (room(name)) return false;
        rooms.push_back(make_shared<Room>(name, length, width));
        return true;
    }
    shared_ptr<Room> room(const string& name) const {
        for (const auto& r : rooms)
            if (r->name == name) return r;
        return nullptr;
    }
    long long area() const {
        long long sum = 0;
        for (const auto& r : rooms) sum += r->area();
        return sum;
    }
    bool removeRoom(const string& name) {
        auto r = room(name);
        if (!r) return false;
        r->pullDown();
        rooms.erase(find(rooms.begin(), rooms.end(), r));
        return true;
    }
    void pullDown() {
        for (const auto& r : rooms) r->pullDown();
        rooms.clear();
    }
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
