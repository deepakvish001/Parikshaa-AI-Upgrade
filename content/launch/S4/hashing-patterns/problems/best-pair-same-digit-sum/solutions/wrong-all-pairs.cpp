#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every pair i < j. That is about 2 * 10^10 pairs for 2 * 10^5
// coupons.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    vector<int> ds(n);
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        int s = 0;
        for (long long y = a[i]; y > 0; y /= 10) s += y % 10;
        ds[i] = s;
    }
    long long ans = -1;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (ds[i] == ds[j]) ans = max(ans, a[i] + a[j]);
    cout << ans << '\n';
    return 0;
}
