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

// Write the class LabBench here: give, shift, takeOut and at.
class LabBench {
public:
    LabBench(int n) {}
    void give(int seat, int id) {}
    void shift(int from, int to) {}
    unique_ptr<Kit> takeOut(int seat) { return nullptr; }
    int at(int seat) const { return -1; }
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
