#include <bits/stdc++.h>
using namespace std;

// set<int> keeps the board sorted. For closest x, lower_bound(x) is the smallest value >= x and
// the element just before it is the largest value < x: no other value can be nearer. A gap can
// be 4 * 10^9, more than an int holds, so both distances are computed as long long.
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
            board.insert(v);                                                   // viz: insert
        } else if (op == "erase") {
            board.erase(v);                                                    // viz: erase
        } else if (board.empty()) {
            out += "NONE\n";                                                   // viz: none
        } else {
            auto it = board.lower_bound(v);
            long long best;
            if (it == board.end()) {
                best = *prev(it);
            } else if (it == board.begin()) {
                best = *it;
            } else {
                long long hi = *it, lo = *prev(it);
                best = (v - lo <= hi - v) ? lo : hi;   // v - lo is long long: lo is long long
            }
            out += to_string(best) + '\n';                                     // viz: pick
        }
    }
    cout << out;
    return 0;
}
