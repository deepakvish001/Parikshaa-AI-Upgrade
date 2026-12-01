#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries flipping every block l..r, keeping its running sum.
// That is n(n + 1) / 2 blocks, about 2 * 10^10 for 2 * 10^5 entries.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        total += a[i];
    }
    long long best = total;
    for (int l = 0; l < n; l++) {
        long long s = 0;
        for (int r = l; r < n; r++) {
            s += a[r];
            best = max(best, total - 2 * s);
        }
    }
    cout << best << '\n';
    return 0;
}
