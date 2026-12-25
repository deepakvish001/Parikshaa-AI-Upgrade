#include <deque>
#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Kit {
    static int alive;
    int id;
    Kit(int i) : id(i) { alive++; }
    Kit(const Kit&) = delete;
    ~Kit() { alive--; }
};
int Kit::alive = 0;

class LabBench {
    vector<unique_ptr<Kit>> seats;

public:
    LabBench(int n) : seats(n + 1) {}
    void give(int seat, int id) { seats[seat] = make_unique<Kit>(id); }
    void shift(int from, int to) {
        if (from == to || !seats[from]) return;
        seats[to] = std::move(seats[from]);
    }
    unique_ptr<Kit> takeOut(int seat) { return seats[seat] ? make_unique<Kit>(seats[seat]->id) : nullptr; }
    int at(int seat) const { return seats[seat] ? seats[seat]->id : -1; }
};

int main() {
    int n, q;
    cin >> n >> q;
    LabBench lab(n);
    deque<unique_ptr<Kit>> repair;
    while (q--) {
        int op, x;
        cin >> op >> x;
        int y = x;
        if (op == 1) {
            int id;
            cin >> id;
            lab.give(x, id);
        } else if (op == 2) {
            cin >> y;
            lab.shift(x, y);
        } else if (op == 3) {
            unique_ptr<Kit> kit = lab.takeOut(x);
            if (kit) repair.push_back(std::move(kit));
        } else if (!repair.empty()) {
            repair.pop_front();
        }
        cout << lab.at(x) << ' ' << lab.at(y) << ' ' << Kit::alive << '\n';
    }
    return 0;
}
