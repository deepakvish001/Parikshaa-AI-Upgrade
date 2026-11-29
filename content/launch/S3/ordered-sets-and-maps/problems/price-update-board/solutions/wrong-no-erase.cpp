#include <bits/stdc++.h>
using namespace std;

// Bug: a new price inserts (p, id) but never erases the old (price, id) pair. The old pair
// stays in the set, so after "set 7 20" and "set 7 80", cheapest still finds (20, 7).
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
            cur[i] = p;
            board.insert({p, i});
        } else if (board.empty()) {
            out += "NONE\n";
        } else if (op == "cheapest") {
            out += to_string(board.begin()->second) + '\n';
        } else {
            int top = board.rbegin()->first;
            out += to_string(board.lower_bound({top, 0})->second) + '\n';
        }
    }
    cout << out;
    return 0;
}
