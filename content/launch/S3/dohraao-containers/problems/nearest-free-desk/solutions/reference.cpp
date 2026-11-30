#include <bits/stdc++.h>
using namespace std;

// set<int> holds the FREE desks, sorted. For near x, lower_bound(x) is the smallest free desk
// >= x and the element just before it is the largest free desk < x; no other desk can be nearer.
// Check end() and begin() before touching *it or prev(it).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    string sheet, out, op;
    cin >> sheet;
    set<int> freeDesks;
    for (int d = 1; d <= n; d++)
        if (sheet[d - 1] == '.') freeDesks.insert(freeDesks.end(), d);
    for (int k = 0; k < q; k++) {
        int x;
        cin >> op >> x;
        if (op == "take") {
            freeDesks.erase(x);                                                // viz: take
        } else if (op == "free") {
            freeDesks.insert(x);                                               // viz: free
        } else if (freeDesks.empty()) {
            out += "NONE\n";                                                   // viz: none
        } else {
            auto it = freeDesks.lower_bound(x);
            int best;
            if (it == freeDesks.end()) {
                best = *prev(it);
            } else if (it == freeDesks.begin() || *it == x) {
                best = *it;
            } else {
                int lo = *prev(it), hi = *it;
                best = (x - lo <= hi - x) ? lo : hi;   // a tie goes to the smaller desk
            }
            out += to_string(best) + '\n';                                     // viz: pick
        }
    }
    cout << out;
    return 0;
}
