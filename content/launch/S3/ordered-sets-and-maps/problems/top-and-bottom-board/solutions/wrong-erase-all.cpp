#include <bits/stdc++.h>
using namespace std;

// Bug: multiset::erase(x) removes EVERY copy of x, not 1. In the first sample the board holds
// 1200, 1500, 1500; "remove 1500" wipes both 1500s, so the 2nd extremes prints 1200 1200
// instead of 1200 1500.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    multiset<int> board;
    string out;
    for (int k = 0; k < q; k++) {
        string op;
        cin >> op;
        if (op == "extremes") {
            if (board.empty()) out += "EMPTY\n";
            else out += to_string(*board.begin()) + ' ' + to_string(*board.rbegin()) + '\n';
            continue;
        }
        int x;
        cin >> x;
        if (op == "add") board.insert(x);
        else board.erase(x);
    }
    cout << out;
    return 0;
}
