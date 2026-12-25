#include <bits/stdc++.h>
using namespace std;

int main() {
    int k, g, q;
    scanf("%d %d %d", &k, &g, &q);
    int n = k * g;
    vector<long long> flow(n), debt(n);
    for (int i = 0; i < n; i++) {
        if (i % g == 0) scanf("%lld", &flow[i]);
        else flow[i] = flow[i - 1];
    }
    while (q--) {
        int kind, l, r;
        long long t, v;
        scanf("%d %lld %d %d", &kind, &t, &l, &r);
        l--;
        long long *f = flow.data(), *d = debt.data();
        if (kind == 3) {
            long long flows = 0, debts = 0;
            for (int i = l; i < r; i++) flows += f[i], debts += d[i];
            printf("%lld\n", flows * t - debts);
            continue;
        }
        scanf("%lld", &v);
        if (kind == 2) {
            for (int i = l; i < r; i++) f[i] += v, d[i] += v * t;
        } else {
            for (int i = l; i < r; i++) {
                if (f[i] > v) {
                    d[i] += (v - f[i]) * t;
                    f[i] = v;
                }
            }
        }
    }
    return 0;
}
