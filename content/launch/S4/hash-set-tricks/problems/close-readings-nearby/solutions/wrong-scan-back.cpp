#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every j it looks back at up to k earlier readings.
// That is O(n * k), about 9 * 10^9 comparisons for 1.35 * 10^5 readings and k close to 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long t;
    cin >> n >> k >> t;
    vector<long long> a(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    for (int j = 1; j <= n; j++) {
        for (int i = j - 1; i >= 1 && j - i <= k; i--) {
            if (llabs(a[i] - a[j]) <= t) {
                cout << i << ' ' << j << '\n';
                return 0;
            }
        }
    }
    cout << -1 << '\n';
    return 0;
}
