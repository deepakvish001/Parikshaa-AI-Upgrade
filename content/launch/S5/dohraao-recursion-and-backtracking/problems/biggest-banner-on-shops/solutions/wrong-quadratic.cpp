#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): tries every stretch l..r. Correct, but n (n + 1) / 2 = 5 * 10^9 stretches for n = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> w(n), h(n);
    for (auto& v : w) cin >> v;
    for (auto& v : h) cin >> v;
    long long best = 0;
    for (int l = 0; l < n; l++) {
        long long low = h[l], width = 0;
        for (int r = l; r < n; r++) {
            low = min(low, h[r]);
            width += w[r];
            best = max(best, low * width);
        }
    }
    cout << best << '\n';
    return 0;
}
