#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

// Correct but too slow: multiplies the codes l..r again for every query. That is O(n) per
// query, about 4 * 10^9 multiplications for 10^5 stations and 5 * 10^4 wide queries.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        long long prod = 1;
        for (int i = l; i <= r; i++) prod = prod * a[i] % MOD;
        out += to_string(prod);
        out += '\n';
    }
    cout << out;
    return 0;
}
