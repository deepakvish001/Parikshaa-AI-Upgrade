#include <bits/stdc++.h>
using namespace std;

// Bug: the plain shortest-window template, which is right only when no value is negative.
// It shrinks only while the sum is >= K. A loss at the front of the window is never dropped,
// and dropping a loss would raise the sum, so the window misses short blocks.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    int best = -1, l = 0;
    long long sum = 0;
    for (int r = 0; r < n; r++) {
        sum += a[r];
        while (l <= r && sum >= k) {
            if (best == -1 || r - l + 1 < best) best = r - l + 1;
            sum -= a[l];
            l++;
        }
    }
    cout << best << '\n';
    return 0;
}
