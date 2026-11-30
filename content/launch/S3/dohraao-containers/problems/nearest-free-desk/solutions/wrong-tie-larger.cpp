#include <bits/stdc++.h>
using namespace std;

// Bug: compares with < instead of <=, so a tie goes to the LARGER desk. With desks 4, 5, 6
// taken, near 5 has desks 3 and 7 both 2 away; this prints 7, but the rule says 3.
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
            freeDesks.erase(x);
        } else if (op == "free") {
            freeDesks.insert(x);
        } else if (freeDesks.empty()) {
            out += "NONE\n";
        } else {
            auto it = freeDesks.lower_bound(x);
            int best;
            if (it == freeDesks.end()) best = *prev(it);
            else if (it == freeDesks.begin() || *it == x) best = *it;
            else {
                int lo = *prev(it), hi = *it;
                best = (x - lo < hi - x) ? lo : hi;
            }
            out += to_string(best) + '\n';
        }
    }
    cout << out;
    return 0;
}
