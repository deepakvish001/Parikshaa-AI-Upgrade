#include <bits/stdc++.h>
using namespace std;

// cur: id -> its price now. board: every (price, id) pair, sorted by price and then by id.
// A new price first erases the old pair, so board never holds a stale price. cheapest is
// board.begin(); priciest is the FIRST pair with the top price, found with lower_bound.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    map<int, int> cur;
    set<pair<int, int>> board;
    string out, op;
    for (int k = 0; k < q; k++) {
        cin >> op;
        if (op == "set") {
            int i, p;
            cin >> i >> p;
            auto it = cur.find(i);
            if (it != cur.end()) board.erase({it->second, i});
            cur[i] = p;
            board.insert({p, i});                                              // viz: set
        } else if (board.empty()) {
            out += "NONE\n";                                                   // viz: none
        } else if (op == "cheapest") {
            out += to_string(board.begin()->second) + '\n';                    // viz: cheap
        } else {
            int top = board.rbegin()->first;
            out += to_string(board.lower_bound({top, 0})->second) + '\n';      // viz: pricey
        }
    }
    cout << out;
    return 0;
}
