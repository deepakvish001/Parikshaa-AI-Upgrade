#include <bits/stdc++.h>
using namespace std;

// Bug: uses a queue (first in, first out). undo removes the OLDEST entry from the front,
// not the newest one, so after an undo, last shows an entry that should be gone.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    queue<int> items;
    string out;
    for (int i = 0; i < q; i++) {
        string op;
        cin >> op;
        if (op == "add") {
            int x;
            cin >> x;
            items.push(x);
        } else if (op == "undo") {
            if (!items.empty()) items.pop();
        } else {
            out += (items.empty() ? string("EMPTY") : to_string(items.back())) + '\n';
        }
    }
    cout << out;
    return 0;
}
