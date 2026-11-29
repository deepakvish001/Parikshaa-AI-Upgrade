#include <bits/stdc++.h>
using namespace std;

// Two multisets: low holds the smaller half, high the larger half. Every value in low is <=
// every value in high, and low.size() is high.size() or high.size() + 1, so *low.rbegin() is the
// lower median. A remove erases 1 copy with erase(find(x)); erase(x) would erase every copy.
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
                out += "EMPTY\n";                                              // viz: empty
            } else {
                int med = *low.rbegin();
                out += to_string(med) + '\n';                                  // viz: median
            }
            continue;
        }
        int x;
        cin >> x;
        if (op == "add") {
            if (low.empty() || x <= *low.rbegin()) {
                low.insert(x);                                                 // viz: to-low
            } else {
                high.insert(x);                                                // viz: to-high
            }
        } else {
            // x is in the book; x <= max(low) means a copy of x is in low, else it is in high
            if (x <= *low.rbegin()) {
                low.erase(low.find(x));                                        // viz: drop
            } else {
                high.erase(high.find(x));                                      // viz: drop
            }
        }
        // 1 add or 1 remove changes a size by 1, so at most 1 value moves across
        if (low.size() > high.size() + 1) {
            auto it = prev(low.end());
            int y = *it;
            low.erase(it);
            high.insert(y);                                                    // viz: shift
        } else if (high.size() > low.size()) {
            auto it = high.begin();
            int y = *it;
            high.erase(it);
            low.insert(y);                                                     // viz: shift
        }
    }
    cout << out;
    return 0;
}
