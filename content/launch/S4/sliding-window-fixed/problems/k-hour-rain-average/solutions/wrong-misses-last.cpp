#include <bits/stdc++.h>
using namespace std;

// Mistake: checks the window that starts at s, then slides, for s = 0 .. n - k - 1. That is only
// n - k windows: the one that starts at n - k (ending on the last hour) is never checked, and with
// k = n no window is checked at all.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long t;
    cin >> n >> k >> t;
    vector<long long> r(n);
    for (auto& x : r) cin >> x;
    long long need = t * k, total = 0;
    for (int i = 0; i < k; i++) total += r[i];
    int heavy = 0;
    for (int s = 0; s < n - k; s++) {
        if (total >= need) heavy++;
        total += r[s + k] - r[s];
    }
    cout << heavy << "\n";
    return 0;
}
