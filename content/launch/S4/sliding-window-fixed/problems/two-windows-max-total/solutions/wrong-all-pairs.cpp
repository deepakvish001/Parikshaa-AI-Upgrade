#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: after building the block totals it tries every pair of starts a < b with
// b >= a + k. That is about (n - 2k)^2 / 2 pairs: about 2 * 10^10 for n = 2 * 10^5 and a small k.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> v(n);
    for (auto &x : v) cin >> x;
    vector<long long> w(n - k + 1, 0);
    long long cur = 0;
    for (int i = 0; i < n; i++) {
        cur += v[i];
        if (i >= k) cur -= v[i - k];
        if (i >= k - 1) w[i - k + 1] = cur;
    }
    long long best = 0;
    for (int a = 0; a <= n - k; a++)
        for (int b = a + k; b <= n - k; b++)
            if (w[a] + w[b] > best) best = w[a] + w[b];
    cout << best << '\n';
    return 0;
}
