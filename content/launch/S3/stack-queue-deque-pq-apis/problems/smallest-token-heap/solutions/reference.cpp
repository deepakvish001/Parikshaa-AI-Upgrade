#include <bits/stdc++.h>
using namespace std;

// priority_queue<int> is a MAX-heap by default: top() is the largest. For the smallest, pass
// greater<int> as the comparator. |x| <= 2 * 10^9 fits in int, and greater<int> only compares
// with >, so nothing can overflow. pop() returns void: read top() first, after an empty check.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    priority_queue<int, vector<int>, greater<int>> heap;
    string out, cmd;
    for (int i = 0; i < q; i++) {
        cin >> cmd;
        if (cmd == "push") {
            int x;
            cin >> x;
            heap.push(x);                                                      // viz: push
        } else if (!heap.empty()) {
            out += to_string(heap.top()) + '\n';                               // viz: pop
            heap.pop();
        } else {
            out += "EMPTY\n";                                                  // viz: empty
        }
    }
    cout << out;
    return 0;
}
