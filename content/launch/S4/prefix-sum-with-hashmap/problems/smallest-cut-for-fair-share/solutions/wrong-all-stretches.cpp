#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every stretch l..r with a running sum. That is n(n + 1) / 2
// stretches, about 2 * 10^10 for n = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long p;
    cin >> n >> p;
    vector<long long> a(n);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        total += a[i];
    }
    if (total % p == 0) {
        cout << 0 << '\n';
        return 0;
    }
    int best = -1;
    for (int l = 0; l < n; l++) {
        long long cut = 0;
        for (int r = l; r < n; r++) {
            cut += a[r];
            int len = r - l + 1;
            if (len < n && (total - cut) % p == 0 && (best == -1 || len < best)) best = len;
        }
    }
    cout << best << '\n';
    return 0;
}
