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

// Write the class KitRoom here: buy, join, leave, holders and bagOf.
class KitRoom {
public:
    KitRoom(int n) {}
    void buy(int m, int id) {}
    void join(int m, int other) {}
    void leave(int m) {}
    long holders(int m) const { return 0; }
    int bagOf(int m) const { return -1; }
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
