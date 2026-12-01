#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, p;
    cin >> n >> m >> p;
    vector<long long> a(n), b(m), c(p);
    for (auto& v : a) cin >> v;
    for (auto& v : b) cin >> v;
    for (auto& v : c) cin >> v;
    int i = 0, j = 0, k = 0;
    long long best = -1;   // the smallest gap seen so far; -1 means none yet
    long long pa = 0, pb = 0, pc = 0;
    while (true) {
        long long lo = min({a[i], b[j], c[k]});
        long long hi = max({a[i], b[j], c[k]});
        long long gap = hi - lo;   // viz: look
        // strictly smaller only: the first triple with the best gap is also the cheapest one
        if (best < 0 || gap < best) {
            best = gap;
            pa = a[i], pb = b[j], pc = c[k];   // viz: better
        }
        // move the pointer at the smallest price; stop when that shop has no next price
        if (a[i] == lo) {
            if (++i == n) break;
        } else if (b[j] == lo) {
            if (++j == m) break;
        } else {
            if (++k == p) break;
        }
    }
    cout << best << '\n' << pa << ' ' << pb << ' ' << pc << '\n';
    return 0;
}
