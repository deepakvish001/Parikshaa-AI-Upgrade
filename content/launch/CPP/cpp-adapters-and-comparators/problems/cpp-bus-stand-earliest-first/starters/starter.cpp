#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

// Write the class EarliestBoard here.
class EarliestBoard {
public:
    void add(int t) {}
    int call() { return 0; }
    int earliest() { return 0; }
    int waiting() { return 0; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    EarliestBoard boards[2];
    while (q--) {
        int kind, g;
        cin >> kind >> g;
        EarliestBoard& b = boards[g - 1];
        if (kind == 1) {
            int t;
            cin >> t;
            b.add(t);
        } else if (kind == 2) {
            cout << b.call() << '\n';
        } else {
            int first = b.earliest();
            cout << first << ' ' << b.waiting() << '\n';
        }
    }
    return 0;
}
