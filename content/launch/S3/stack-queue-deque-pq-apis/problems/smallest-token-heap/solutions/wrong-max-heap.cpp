#include <bits/stdc++.h>
using namespace std;

// Bug: priority_queue<int> with no comparator is a MAX-heap, so top() is the LARGEST value.
// In the first sample the first pop prints 40 instead of -15.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    priority_queue<int> heap;
    string out, cmd;
    for (int i = 0; i < q; i++) {
        cin >> cmd;
        if (cmd == "push") {
            int x;
            cin >> x;
            heap.push(x);
        } else if (!heap.empty()) {
            out += to_string(heap.top()) + '\n';
            heap.pop();
        } else {
            out += "EMPTY\n";
        }
    }
    cout << out;
    return 0;
}
