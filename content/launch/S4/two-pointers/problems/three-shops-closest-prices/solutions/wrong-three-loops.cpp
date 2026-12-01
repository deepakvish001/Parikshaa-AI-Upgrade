#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every triple, n * m * p of them. With 10^5 prices in one shop and
// thousands in the others that is far over 10^10 triples.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, p;
    cin >> n >> m >> p;
    vector<long long> a(n), b(m), c(p);
    for (auto& v : a) cin >> v;
    for (auto& v : b) cin >> v;
    for (auto& v : c) cin >> v;
    long long bg = -1, bs = 0, pa = 0, pb = 0, pc = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++)
            for (int k = 0; k < p; k++) {
                long long g = max({a[i], b[j], c[k]}) - min({a[i], b[j], c[k]});
                long long s = a[i] + b[j] + c[k];
                if (bg < 0 || g < bg || (g == bg && make_tuple(s, a[i], b[j]) < make_tuple(bs, pa, pb))) {
                    bg = g, bs = s;
                    pa = a[i], pb = b[j], pc = c[k];
                }
            }
    cout << bg << '\n' << pa << ' ' << pb << ' ' << pc << '\n';
    return 0;
}
