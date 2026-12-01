#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every query it walks the days 1..r again with a running stock.
// That is O(n) per query, about 8 * 10^9 steps for 2 * 10^5 days and 4 * 10^4 queries.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> c(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> c[i];
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        long long stock = 0, bill = 0;
        for (int day = 1; day <= r; day++) {
            stock += c[day];
            if (day >= l) bill += stock;
        }
        out += to_string(bill);
        out += '\n';
    }
    cout << out;
    return 0;
}
