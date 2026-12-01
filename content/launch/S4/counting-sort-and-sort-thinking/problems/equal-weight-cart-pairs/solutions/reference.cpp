#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int m = 2 * n;
    // A weight fits in 32 bits, but a cart total can reach 4 * 10^9, so long long.
    vector<long long> w(m);
    for (auto& x : w) cin >> x;
    // Once sorted, the lightest parcel must share a cart with the heaviest one.
    sort(w.begin(), w.end());  // viz: sorted
    long long target = w[0] + w[m - 1];
    bool ok = true;
    for (int i = 0; i < n; i++) {
        long long s = w[i] + w[m - 1 - i];  // viz: pair
        if (s != target) {
            ok = false;
            break;
        }
    }
    if (ok) cout << "YES " << target << "\n";
    else cout << "NO\n";
    return 0;
}
