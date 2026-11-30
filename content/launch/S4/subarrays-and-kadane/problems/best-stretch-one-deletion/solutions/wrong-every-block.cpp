#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every block l..r and keeps its sum and its smallest score.
// That is n(n + 1) / 2 blocks, about 5 * 10^9 for 10^5 songs.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long best = LLONG_MIN;
    for (int l = 0; l < n; l++) {
        long long sum = 0, low = LLONG_MAX;
        for (int r = l; r < n; r++) {
            sum += a[r];
            low = min(low, a[r]);
            long long cand = sum;
            if (r > l && low < 0) cand = sum - low;
            best = max(best, cand);
        }
    }
    cout << best << '\n';
    return 0;
}
