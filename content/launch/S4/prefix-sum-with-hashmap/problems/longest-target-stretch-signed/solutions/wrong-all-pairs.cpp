#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: every start l is extended to every end r with a running sum.
// With n = 2 * 10^5 that is about 2 * 10^10 additions.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    int best = 0;
    for (int l = 0; l < n; l++) {
        long long s = 0;
        for (int r = l; r < n; r++) {
            s += a[r];
            if (s == k && r - l + 1 > best) best = r - l + 1;
        }
    }
    cout << best << "\n";
    return 0;
}
