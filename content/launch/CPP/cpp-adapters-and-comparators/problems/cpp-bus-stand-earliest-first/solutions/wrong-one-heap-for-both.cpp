#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

class EarliestBoard {
    static inline priority_queue<int, vector<int>, greater<int>> heap;

public:
    void add(int t) { heap.push(t); }
    int earliest() { return heap.empty() ? -1 : heap.top(); }
    int call() {
        if (heap.empty()) return -1;
        int t = heap.top();
        heap.pop();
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
