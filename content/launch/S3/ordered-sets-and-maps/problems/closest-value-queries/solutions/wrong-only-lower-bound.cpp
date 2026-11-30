#include <bits/stdc++.h>
using namespace std;

// Bug: looks only at lower_bound(v), the smallest value >= v, and falls back to the largest
// value only when there is none. The value just below v is never compared, so with 1 and 10 on
// the board, closest 2 prints 10 instead of 1.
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
            int best = (it == board.end()) ? *board.rbegin() : *it;
            out += to_string(best) + '\n';
        }
    }
    cout << out;
    return 0;
}
