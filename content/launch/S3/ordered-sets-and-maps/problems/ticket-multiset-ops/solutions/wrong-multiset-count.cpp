#include <bits/stdc++.h>
using namespace std;

// Bug (speed): a correct multiset, but count uses desk.count(x), which walks over every copy
// of x one by one. With 3 * 10^4 tickets of 1 price and 3 * 10^4 count lines that is about
// 9 * 10^8 steps through the tree.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    multiset<int> desk;
    string out, op;
    for (int k = 0; k < q; k++) {
        int x;
        cin >> op >> x;
        if (op == "add") {
            desk.insert(x);
        } else if (op == "sell") {
            auto it = desk.find(x);
            if (it == desk.end()) {
                out += "NO\n";
            } else {
                desk.erase(it);
                out += "YES\n";
            }
        } else if (op == "count") {
            out += to_string(desk.count(x)) + '\n';
        } else {
            auto it = desk.upper_bound(x);
            out += (it == desk.end() ? string("NONE") : to_string(*it)) + '\n';
        }
    }
    cout << out;
    return 0;
}
