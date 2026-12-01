#include <bits/stdc++.h>
using namespace std;

// Slow: sorts, then scans all k heights of every window to find its tallest and its shortest.
// That is (n - k + 1) * k steps; with 1.5 * 10^5 students and k = 75000 it is about 5.6 * 10^9.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> h(n);
    for (auto &x : h) cin >> x;
    sort(h.begin(), h.end());
    int best = INT_MAX;
    for (int i = 0; i + k <= n; i++) {
        int lo = h[i], hi = h[i];
        for (int j = i; j < i + k; j++) {
            if (h[j] < lo) lo = h[j];
            if (h[j] > hi) hi = h[j];
        }
        best = min(best, hi - lo);
    }
    cout << best << '\n';
    return 0;
}
