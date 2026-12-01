#include <bits/stdc++.h>
using namespace std;

// Bug: the brute force in C++. Every window is added up from scratch: (n - k + 1) * k steps,
// 10^10 for n = 200000 and k = 100000. Right answers, far too slow.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    long long best = LLONG_MIN;
    int start = 1;
    for (int l = 0; l + k <= n; l++) {
        long long s = 0;
        for (int i = l; i < l + k; i++) s += a[i];
        if (s > best) {
            best = s;
            start = l + 1;
        }
    }
    cout << best << ' ' << start << '\n';
    return 0;
}
