#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Bag {
    static int alive;
    int id;
    Bag(int i) : id(i) { alive++; }
    Bag(const Bag&) = delete;
    ~Bag() { alive--; }
};
int Bag::alive = 0;

class KitRoom {
    vector<shared_ptr<Bag>> bags;

public:
    KitRoom(int n) : bags(n + 1) {}
    void buy(int m, int id) { bags[m] = make_shared<Bag>(id); }
    void join(int m, int other) { if (bags[other]) bags[m] = make_shared<Bag>(bags[other]->id); else bags[m].reset(); }
    void leave(int m) { bags[m].reset(); }
    long holders(int m) const { return bags[m].use_count(); }
    int bagOf(int m) const { return bags[m] ? bags[m]->id : -1; }
};

int main() {
    int n, q;
    cin >> n >> q;
    KitRoom room(n);
    while (q--) {
        int op, m;
        cin >> op >> m;
        if (op == 1) {
            int id;
            cin >> id;
            room.buy(m, id);
        } else if (op == 2) {
            int other;
            cin >> other;
            room.join(m, other);
        } else {
            room.leave(m);
        }
        cout << room.bagOf(m) << ' ' << room.holders(m) << ' ' << Bag::alive << '\n';
    }
    return 0;
}
