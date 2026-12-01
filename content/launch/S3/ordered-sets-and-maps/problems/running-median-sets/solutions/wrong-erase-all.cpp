#include <bits/stdc++.h>
using namespace std;

// WRONG: removes with multiset::erase(x), which erases EVERY copy of x, not 1. With 3 equal
// values in the book, 1 remove takes all 3 out and the sizes no longer match the book.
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
                low.erase(x);
            } else {
                high.erase(x);
            }
        }
        // 1 add or 1 remove changes a size by 1, so at most 1 value moves across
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
