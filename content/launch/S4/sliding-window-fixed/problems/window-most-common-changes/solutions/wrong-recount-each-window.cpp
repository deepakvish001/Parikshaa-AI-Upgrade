#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every window it counts the k colours again from scratch (with a
// compressed count array) and then clears them. That is about 2 * (n - k + 1) * k steps:
// about 2 * 10^10 for n = 2 * 10^5 and k = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (auto &x : a) cin >> x;
    vector<int> ids(a.begin(), a.end());
    sort(ids.begin(), ids.end());
    ids.erase(unique(ids.begin(), ids.end()), ids.end());
    for (auto &x : a) x = lower_bound(ids.begin(), ids.end(), x) - ids.begin();
    vector<int> f(ids.size(), 0);
    int best = k;
    for (int s = 0; s + k <= n; s++) {
        int top = 0;
        for (int j = s; j < s + k; j++) top = max(top, ++f[a[j]]);
        for (int j = s; j < s + k; j++) f[a[j]] = 0;
        best = min(best, k - top);
    }
    cout << best << '\n';
    return 0;
}
