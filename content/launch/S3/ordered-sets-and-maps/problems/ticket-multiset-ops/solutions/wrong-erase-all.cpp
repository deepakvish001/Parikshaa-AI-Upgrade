#include <bits/stdc++.h>
using namespace std;

// Bug: sells with desk.erase(x). On a multiset, erase(value) removes EVERY ticket with that
// price, not 1. After add 200 three times, sell 200 leaves the desk empty.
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
            out += desk.erase(x) > 0 ? "YES\n" : "NO\n";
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
