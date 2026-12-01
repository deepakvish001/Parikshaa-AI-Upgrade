#include <bits/stdc++.h>
using namespace std;

// Sliding window: add the first k values once, then drop a[i - k] and add a[i].
// A sum reaches 4*10^14 in size, so s and best are long long. best starts at the first
// window, not at 0, because every sum can be negative. A tie keeps the earlier start (>).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    long long s = 0;
    for (int i = 0; i < k; i++) s += a[i];
    long long best = s;
    int start = 1;                                                             // viz: first
    for (int i = k; i < n; i++) {
        s += a[i] - a[i - k];                                                  // viz: slide
        if (s > best) {
            best = s;
            start = i - k + 2;
        }
    }
    cout << best << ' ' << start << '\n';
    return 0;
}
