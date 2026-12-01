#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every first day l it adds days l, l + 1, ... until the total reaches K.
// When few blocks reach K, that is about n^2 / 2 = 2 * 10^10 additions for 2 * 10^5 days.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    int best = -1;
    for (int l = 0; l < n; l++) {
        long long total = 0;
        for (int r = l; r < n; r++) {
            total += a[r];
            if (total >= k) {
                if (best == -1 || r - l + 1 < best) best = r - l + 1;
                break;
            }
        }
    }
    cout << best << '\n';
    return 0;
}
