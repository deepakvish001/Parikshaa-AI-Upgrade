#include <bits/stdc++.h>
using namespace std;

// The log is a vector: push_back adds at the end, pop_back removes from the end, back() reads the end.
// All three are O(1) (push_back is O(1) on average), and the end is the only place we touch.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> items;
    items.reserve(q);
    string out;
    for (int i = 0; i < q; i++) {
        string op;
        cin >> op;
        if (op == "add") {
            int x;
            cin >> x;
            items.push_back(x);                                       // viz: add
        } else if (op == "undo") {
            if (!items.empty()) {
                items.pop_back();                                     // viz: undo
            }
        } else {
            out += (items.empty() ? string("EMPTY") : to_string(items.back())) + '\n';   // viz: last
        }
    }
    cout << out;
    return 0;
}
