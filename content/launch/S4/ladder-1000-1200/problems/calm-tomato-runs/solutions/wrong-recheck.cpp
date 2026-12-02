#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: for every first day it checks all k nights of the run again,
// stopping at the first crash. When no night crashes, that is (n - k) * k checks:
// about 2.25 * 10^10 for n = 3 * 10^5 and k = 1.5 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<long long> a(n);
        for (auto& v : a) cin >> v;
        long long ans = 0;
        for (int i = 0; i + k < n; i++) {
            bool calm = true;
            for (int j = i; j < i + k; j++) {
                if (a[j] >= 2 * a[j + 1]) {
                    calm = false;
                    break;
                }
            }
            if (calm) ans++;
        }
        cout << ans << "\n";
    }
    return 0;
}
