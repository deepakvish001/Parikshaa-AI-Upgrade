#include <bits/stdc++.h>
using namespace std;

// Bug (speed): keeps every box in a multiset and answers with
// distance(lower_bound(l), upper_bound(r)). The bounds are O(log n), but distance on set
// iterators walks 1 node at a time: 2.5 * 10^4 counts over 2.5 * 10^4 boxes is about
// 6 * 10^8 steps through the tree.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    multiset<int> boxes;
    string out, op;
    for (int k = 0; k < q; k++) {
        cin >> op;
        if (op == "add") {
            int x;
            cin >> x;
            boxes.insert(x);
        } else {
            int l, r;
            cin >> l >> r;
            out += to_string(distance(boxes.lower_bound(l), boxes.upper_bound(r))) + '\n';
        }
    }
    cout << out;
    return 0;
}
