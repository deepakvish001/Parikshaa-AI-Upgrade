#include <bits/stdc++.h>
using namespace std;

// Bug: unordered_set<int> with a running min and max gets every per-shop line right, but the
// final list is printed in the set's own bucket order, which is not increasing order.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    unordered_set<int> prices;
    int lo = INT_MAX, hi = 0;
    string out;
    for (int i = 0; i < m; i++) {
        int c;
        cin >> c;
        for (int j = 0; j < c; j++) {
            int p;
            cin >> p;
            prices.insert(p);
            lo = min(lo, p);
            hi = max(hi, p);
        }
        out += to_string(prices.size()) + ' ' + to_string(lo) + ' ' + to_string(hi) + '\n';
    }
    bool firstOne = true;
    for (int p : prices) {
        if (!firstOne) out += ' ';
        out += to_string(p);
        firstOne = false;
    }
    out += '\n';
    cout << out;
    return 0;
}
