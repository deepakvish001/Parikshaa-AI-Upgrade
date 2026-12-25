#include <functional>
#include <iostream>
#include <queue>
#include <set>
#include <vector>
using namespace std;

class EarliestBoard {
    set<int> heap;

public:
    void add(int t) { heap.insert(t); }
    int earliest() { return heap.empty() ? -1 : *heap.begin(); }
    int call() {
        if (heap.empty()) return -1;
        int t = *heap.begin();
        heap.erase(heap.begin());
        return t;
    }
    int waiting() { return (int)heap.size(); }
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
