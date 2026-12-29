#include <bits/stdc++.h>
using namespace std;

struct Exhibit {
    virtual ~Exhibit() = default;
    virtual string name() const = 0;
    virtual long long value() const = 0;
};

struct Loan {
    shared_ptr<Exhibit> exhibit;
    int lastDay;
};

class Room {
    string name_;
    size_t places;
    vector<Loan> loans;

public:
    Room(string name, int places) : name_(std::move(name)), places(places) {}
    const string& name() const { return name_; }
    bool isFull() const { return loans.size() == places; }
    void takeIn(Loan loan) { loans.push_back(std::move(loan)); }
    int find(const string& exhibit) const {
        for (size_t i = 0; i < loans.size(); i++)
            if (loans[i].exhibit->name() == exhibit) return (int)i;
        return -1;
    }
    Loan takeOut(int i) {
        Loan loan = loans[i];
        loans.erase(loans.begin() + i);
        return loan;
    }
    long long value() const {
        long long sum = 0;
        for (const auto& loan : loans) sum += loan.exhibit->value();
        return sum;
    }
    vector<shared_ptr<Exhibit>> giveBackUntil(int day) {
        vector<shared_ptr<Exhibit>> back;
        vector<Loan> stay;
        for (const auto& loan : loans) {
            if (loan.lastDay <= day) back.push_back(loan.exhibit);
            else stay.push_back(loan);
        }
        loans = stay;
        return back;
    }
};

class Museum {
    vector<unique_ptr<Room>> rooms;

    Room* open(const string& name) const {
        for (const auto& room : rooms)
            if (room->name() == name) return room.get();
        return nullptr;
    }
    Room* roomWith(const string& exhibit) const {
        for (const auto& room : rooms)
            if (room->find(exhibit) >= 0) return room.get();
        return nullptr;
    }

public:
    bool openRoom(const string& name, int places) {
        if (open(name)) return false;
        rooms.push_back(make_unique<Room>(name, places));
        return true;
    }
    bool show(shared_ptr<Exhibit> exhibit, const string& room, int lastDay) {
        Room* target = open(room);
        if (!target || target->isFull() || roomWith(exhibit->name())) return false;
        target->takeIn({std::move(exhibit), lastDay});
        return true;
    }
    bool move(const string& exhibitName, const string& room) {
        Room *old = roomWith(exhibitName), *target = open(room);
        if (!old || !target || old == target || target->isFull()) return false;
        target->takeIn(old->takeOut(old->find(exhibitName)));
        return true;
    }
    long long value(const string& room) const { return open(room) ? open(room)->value() : 0; }
    vector<shared_ptr<Exhibit>> endDay(int day) {
        vector<shared_ptr<Exhibit>> back;
        for (const auto& room : rooms)
            for (auto& exhibit : room->giveBackUntil(day)) back.push_back(exhibit);
        return back;
    }
    vector<shared_ptr<Exhibit>> closeRoom(const string& name) {
        vector<shared_ptr<Exhibit>> back;
        for (size_t i = 0; i < rooms.size(); i++) {
            if (rooms[i]->name() != name) continue;
            back = rooms[i]->giveBackUntil(INT_MAX);
            rooms.erase(rooms.begin() + i);
            break;
        }
        return back;
    }
};

// ---- The program around your class. ----
class Piece : public Exhibit {
    string name_;

public:
    long long price;
    Piece(string name, long long price) : name_(std::move(name)), price(price) {}
    string name() const override { return name_; }
    long long value() const override { return price; }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Piece>> pieces;
    Museum museum;
    auto yes = [](bool answer) { cout << (answer ? "yes\n" : "no\n"); };
    auto home = [&](const vector<shared_ptr<Exhibit>>& back) {
        if (back.empty()) cout << "-";
        for (size_t i = 0; i < back.size(); i++) {
            shared_ptr<Exhibit> mine = pieces[back[i]->name()];
            cout << (i ? " " : "") << (mine == back[i] ? back[i]->name() : "copy");
        }
        cout << "\n";
    };
    while (q--) {
        string name, a, room;
        long long n = 0;
        cin >> name >> a;
        if (name == "show" || name == "move") cin >> room;
        if (name == "piece" || name == "price" || name == "open" || name == "show") cin >> n;
        bool known = pieces.count(a) > 0;
        if (name == "piece") {
            if (known) cout << "taken\n";
            else pieces[a] = make_shared<Piece>(a, n);
        } else if ((name == "price" || name == "show") && !known) cout << "unknown\n";
        else if (name == "price") pieces[a]->price = n;
        else if (name == "open") yes(museum.openRoom(a, (int)n));
        else if (name == "show") yes(museum.show(pieces[a], room, (int)n));
        else if (name == "move") yes(museum.move(a, room));
        else if (name == "value") cout << museum.value(a) << "\n";
        else if (name == "day") home(museum.endDay(stoi(a)));
        else home(museum.closeRoom(a));
    }
}
