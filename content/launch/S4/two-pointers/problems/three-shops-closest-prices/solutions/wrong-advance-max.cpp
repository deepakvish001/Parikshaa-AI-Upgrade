#include <bits/stdc++.h>
using namespace std;

// Bug: moves the pointer at the LARGEST price. That only makes the gap bigger: the smallest price
// stays where it is, and the triples that would close the gap are never looked at.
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
    long long best = -1, pa = 0, pb = 0, pc = 0;
    while (true) {
        long long lo = min({a[i], b[j], c[k]});
        long long hi = max({a[i], b[j], c[k]});
        if (best < 0 || hi - lo < best) {
            best = hi - lo;
            pa = a[i], pb = b[j], pc = c[k];
        }
        if (a[i] == hi) {
            if (++i == n) break;
        } else if (b[j] == hi) {
            if (++j == m) break;
        } else {
            if (++k == p) break;
        }
    }
    cout << best << '\n' << pa << ' ' << pb << ' ' << pc << '\n';
    return 0;
}
