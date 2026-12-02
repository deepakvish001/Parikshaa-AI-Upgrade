#include <bits/stdc++.h>
using namespace std;

// Mistake: correct, but adds up every block l..r: n * (n + 1) / 2 blocks, about 2 * 10^10 for
// a strip of 2 * 10^5 plots.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> a(n);
        long long total = 0;
        for (auto &x : a) {
            cin >> x;
            total += x;
        }
        bool ok = true;
        for (int l = 0; l < n; l++) {
            long long s = 0;
            for (int r = l; r < n; r++) {
                s += a[r];
                if (!(l == 0 && r == n - 1) && s >= total) ok = false;
            }
        }
        cout << (ok ? "YES" : "NO") << "\n";
    }
    return 0;
}
