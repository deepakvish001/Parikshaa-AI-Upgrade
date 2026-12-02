#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: for every front count x it tries every back count y.
// With n = 2 * 10^5 that is about 2 * 10^10 comparisons.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n), pre(n + 1, 0), suf(n + 1, 0);
    for (auto& x : a) cin >> x;
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
    for (int j = 0; j < n; j++) suf[j + 1] = suf[j] + a[n - 1 - j];
    long long best = 0;
    for (int x = 0; x <= n; x++)
        for (int y = 0; x + y <= n; y++)
            if (pre[x] == suf[y] && pre[x] > best) best = pre[x];
    cout << best << "\n";
    return 0;
}
