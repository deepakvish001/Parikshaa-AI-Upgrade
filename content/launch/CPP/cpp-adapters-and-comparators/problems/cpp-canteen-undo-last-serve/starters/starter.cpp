#include <algorithm>
#include <iostream>
#include <queue>
#include <stack>
#include <vector>
using namespace std;

// Write the class Counter here.
class Counter {
public:
    void add(int minutes) {}
    int serve() { return 0; }
    int undo() { return 0; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    Counter counter;
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            int minutes;
            cin >> minutes;
            counter.add(minutes);
        } else if (kind == 2) {
            cout << counter.serve() << '\n';
        } else {
            cout << counter.undo() << '\n';
        }
    }
    return 0;
}
