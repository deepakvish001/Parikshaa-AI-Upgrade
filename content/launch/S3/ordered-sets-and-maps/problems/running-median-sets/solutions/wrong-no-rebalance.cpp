#include <bits/stdc++.h>
using namespace std;

// WRONG: picks the right half for a remove, but balances the halves only after an add.
// After a remove, low can be 2 smaller than it should be, and *low.rbegin() is no longer
// the lower median.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    multiset<int> low, high;
    string out, op;
    for (int k = 0; k < q; k++) {
        cin >> op;
        if (op == "median") {
            if (low.empty()) {
                out += "EMPTY\n";
            } else {
                int med = *low.rbegin();
                out += to_string(med) + '\n';
            }
            continue;
        }
        int x;
        cin >> x;
        if (op == "add") {
            if (low.empty() || x <= *low.rbegin()) {
                low.insert(x);
            } else {
                high.insert(x);
            }
        } else {
            // x is in the book; x <= max(low) means a copy of x is in low, else it is in high
            if (x <= *low.rbegin()) {
                low.erase(low.find(x));
            } else {
                high.erase(high.find(x));
            }
        }
        if (op == "remove") continue;   // the bug: no balancing after a remove
        if (low.size() > high.size() + 1) {
            auto it = prev(low.end());
            int y = *it;
            low.erase(it);
            high.insert(y);
        } else if (high.size() > low.size()) {
            auto it = high.begin();
            int y = *it;
            high.erase(it);
            low.insert(y);
        }
    }
    cout << out;
    return 0;
}
