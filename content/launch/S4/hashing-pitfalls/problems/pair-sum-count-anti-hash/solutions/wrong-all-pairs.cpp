#include <bits/stdc++.h>
using namespace std;

// Checks every pair i < j: correct, but about n^2 / 2 = 2 * 10^10 sums for n = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    long long ans = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (a[i] + a[j] == k) ans++;
    cout << ans << '\n';
    return 0;
}
