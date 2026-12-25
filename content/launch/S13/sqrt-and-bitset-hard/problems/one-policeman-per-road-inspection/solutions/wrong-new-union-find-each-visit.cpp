#include <bits/stdc++.h>
using namespace std;

int up[10001], turn_[10001];

int root(int x) {
    if (up[x] == x) return x;
    int above = up[x], top = root(above);
    turn_[x] ^= turn_[above];
    return up[x] = top;
}

int main() {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    vector<long long> pay(n + 1, 0), here, there;
    for (int i = 1; i <= n; i++) scanf("%lld", &pay[i]);
    vector<int> a(m + 1), b(m + 1);
    for (int i = 1; i <= m; i++) scanf("%d %d", &a[i], &b[i]);
    while (q--) {
        int l, r;
        scanf("%d %d", &l, &r);
        here = pay;
        there.assign(n + 1, 0);
        for (int i = 0; i <= n; i++) up[i] = i, turn_[i] = 0;
        long long cost = 0;
        for (int i = l; i <= r; i++) {
            int x = root(a[i]), y = root(b[i]), t = turn_[a[i]] ^ turn_[b[i]] ^ 1;
            if (x == y) {
                if (!t) continue;
                cost = -1;
                break;
            }
            cost -= min(here[x], there[x]) + min(here[y], there[y]);
            up[y] = x;
            turn_[y] = t;
            here[x] += t ? there[y] : here[y];
            there[x] += t ? here[y] : there[y];
            cost += min(here[x], there[x]);
        }
        printf("%lld\n", cost);
    }
}
