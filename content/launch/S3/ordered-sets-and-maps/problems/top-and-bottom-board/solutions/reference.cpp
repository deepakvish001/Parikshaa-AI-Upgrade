#include <bits/stdc++.h>
using namespace std;

// multiset<int> keeps every copy of a bid, sorted. begin() is the smallest, rbegin() the
// largest. erase(find(x)) removes exactly 1 copy; erase(x) would remove ALL copies of x.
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
            string line = "EMPTY";
            if (!board.empty()) line = to_string(*board.begin()) + ' ' + to_string(*board.rbegin());
            out += line + '\n';                                                // viz: show
            continue;
        }
        int x;
        cin >> x;
        if (op == "add") {
            board.insert(x);                                                   // viz: add
        } else {
            board.erase(board.find(x));                                        // viz: remove
        }
    }
    cout << out;
    return 0;
}
