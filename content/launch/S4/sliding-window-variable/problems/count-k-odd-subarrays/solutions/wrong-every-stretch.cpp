#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every first delivery l it walks right, counting odd house numbers, and
// stops only when the count passes k. When k is at least the number of odd houses after l, every
// walk reaches the end: about n^2 / 2 = 2 * 10^10 steps for 2 * 10^5 deliveries.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long ans = 0;
    for (int l = 0; l < n; l++) {
        int odd = 0;
        for (int r = l; r < n; r++) {
            if (a[r] % 2 != 0) odd++;
            if (odd > k) break;
            if (odd == k) ans++;
        }
    }
    cout << ans << '\n';
    return 0;
}
