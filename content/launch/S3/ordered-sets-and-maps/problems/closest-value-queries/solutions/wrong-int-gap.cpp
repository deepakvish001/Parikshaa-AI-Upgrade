#include <bits/stdc++.h>
using namespace std;

// Bug: the 2 distances are computed in int. With -2 * 10^9 and 1.5 * 10^9 on the board and
// v = 10^9, v - lo is 3 * 10^9, which does not fit in an int; it wraps to a negative number,
// so the far value looks nearer.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    set<int> board;
    string out, op;
    for (int k = 0; k < q; k++) {
        int v;
        cin >> op >> v;
        if (op == "insert") {
            board.insert(v);
        } else if (op == "erase") {
            board.erase(v);
        } else if (board.empty()) {
            out += "NONE\n";
        } else {
            auto it = board.lower_bound(v);
            long long best;
            if (it == board.end()) {
                best = *prev(it);
            } else if (it == board.begin()) {
                best = *it;
            } else {
                int hi = *it, lo = *prev(it);
                int dlo = v - lo, dhi = hi - v;
                best = (dlo <= dhi) ? lo : hi;
            }
            out += to_string(best) + '\n';
        }
    }
    cout << out;
    return 0;
}
