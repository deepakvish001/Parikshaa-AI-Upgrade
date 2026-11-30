#include <bits/stdc++.h>
using namespace std;

// Bug (speed): checks each price with std::lower_bound(prices.begin(), prices.end(), p) on a
// set<int>. A set iterator can only step 1 node at a time, so the free function walks the
// set from the start: O(D) per price. prices.lower_bound(p), the member, would be O(log D).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    set<int> prices;
    string out;
    for (int i = 0; i < m; i++) {
        int c;
        cin >> c;
        for (int j = 0; j < c; j++) {
            int p;
            cin >> p;
            auto it = lower_bound(prices.begin(), prices.end(), p);
            if (it == prices.end() || *it != p) prices.insert(it, p);
        }
        out += to_string(prices.size()) + ' ' + to_string(*prices.begin()) + ' ' +
               to_string(*prices.rbegin()) + '\n';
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
