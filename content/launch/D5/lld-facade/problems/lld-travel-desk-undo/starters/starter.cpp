#include <bits/stdc++.h>
using namespace std;

class Trains {
    int last = 100;
    map<int, int> tickets;

public:
    int free = 0;
    int book(int people) {
        if (people > free) {
            cout << "train no\n";
            return 0;
        }
        free -= people;
        tickets[++last] = people;
        cout << "train " << last << " for " << people << "\n";
        return last;
    }

    void cancel(int ticket) {
        free += tickets[ticket];
        cout << "train " << ticket << " back\n";
    }
};

class Hotel {
    int last = 200;
    map<int, int> keys;

public:
    int free = 0;
    int reserve(int rooms) {
        if (rooms > free) {
            cout << "room no\n";
            return 0;
        }
        free -= rooms;
        keys[++last] = rooms;
        cout << "room " << last << " for " << rooms << "\n";
        return last;
    }

    void release(int key) {
        free += keys[key];
        cout << "room " << key << " back\n";
    }
};

class Cabs {
    int last = 300;

public:
    int free = 0;
    int send() {
        if (free == 0) {
            cout << "cab no\n";
            return 0;
        }
        free--;
        cout << "cab " << ++last << "\n";
        return last;
    }

    void callOff(int cab) {
        free++;
        cout << "cab " << cab << " back\n";
    }
};

class TravelDesk {
public:
    TravelDesk(Trains& trains, Hotel& hotel, Cabs& cabs) {} // TODO
    string book(int people) { return ""; }
    bool cancel(int trip) { return false; }
};

// ---- The program around your classes. ----
int main() {
    Trains trains;
    Hotel hotel;
    Cabs cabs;
    TravelDesk a(trains, hotel, cabs), b(trains, hotel, cabs);
    int q, x, y, z;
    cin >> q;
    while (q--) {
        string command, name, word;
        cin >> command;
        if (command == "stock") {
            cin >> x >> y >> z;
            trains.free += x;
            hotel.free += y;
            cabs.free += z;
        } else if (command == "free") {
            cout << trains.free << " " << hotel.free << " " << cabs.free << "\n";
        } else {
            cin >> name >> x;
            TravelDesk& desk = name == "a" ? a : b;
            if (command == "trip") word = desk.book(x);
            else word = desk.cancel(x) ? "cancelled" : "refused";
            cout << word << "\n";
        }
    }
}
