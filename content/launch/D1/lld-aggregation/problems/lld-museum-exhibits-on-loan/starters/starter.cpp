#include <bits/stdc++.h>
using namespace std;

struct Exhibit {
    virtual ~Exhibit() = default;
    virtual string name() const = 0;
    virtual long long value() const = 0;
};

class Museum {
    // TODO: a class of your own for a room may help
public:
    bool openRoom(const string& name, int places) { return false; }
    bool show(shared_ptr<Exhibit> exhibit, const string& room, int lastDay) { return false; }
    bool move(const string& exhibitName, const string& room) { return false; }
    long long value(const string& room) const { return 0; }
    vector<shared_ptr<Exhibit>> endDay(int day) { return {}; }
    vector<shared_ptr<Exhibit>> closeRoom(const string& name) { return {}; }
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
