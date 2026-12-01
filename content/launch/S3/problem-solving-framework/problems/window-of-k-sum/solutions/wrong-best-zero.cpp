#include <bits/stdc++.h>
using namespace std;

// Bug: best starts at 0, as if some window sum were always at least 0. When every window sum is
// negative, no window beats 0: on sample 2 it prints 0 1 instead of -4 2.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    long long s = 0;
    for (int i = 0; i < k; i++) s += a[i];
    long long best = 0;
    int start = 1;
    if (s > best) best = s;
    for (int i = k; i < n; i++) {
        s += a[i] - a[i - k];
        if (s > best) {
            best = s;
            start = i - k + 2;
        }
    }
    cout << best << ' ' << start << '\n';
    return 0;
}
