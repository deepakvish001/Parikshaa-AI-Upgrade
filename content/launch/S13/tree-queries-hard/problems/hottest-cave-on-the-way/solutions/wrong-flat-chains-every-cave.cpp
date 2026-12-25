#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 1;
    vector<int> p(n + 1), size_(n + 1, 1), heavy(n + 1), top(n + 1), place(n + 1);
    for (int i = 2; i <= n; i++) if (scanf("%d", &p[i]) != 1) return 1;
    for (int v = n; v > 1; v--) size_[p[v]] += size_[v];
    for (int v = 2; v <= n; v++) {
        if (heavy[p[v]] == 0 || size_[v] > size_[heavy[p[v]]]) heavy[p[v]] = v;
    }
    int o = 0;
    for (int h = 1; h <= n; h++) {
        if (top[h] != 0) continue;
        for (int v = h; v != 0; v = heavy[v]) {
            top[v] = h;
            place[v] = o++;
        }
    }
    vector<long long> start(n), speed(n);
    for (long long now = 1; now <= q; now++) {
        int kind, u, v;
        if (scanf("%d %d %d", &kind, &u, &v) != 3) return 1;
        if (kind == 1) {
            int x = place[u];
            start[x] += (speed[x] - v) * now;
            speed[x] = v;
            continue;
        }
        long long best = LLONG_MIN;
        while (true) {
            if (top[u] < top[v]) swap(u, v);
            bool last = top[u] == top[v];
            int l = last ? min(place[u], place[v]) : place[top[u]];
            int r = last ? max(place[u], place[v]) : place[u];
            for (int i = l; i <= r; i++) best = max(best, start[i] + speed[i] * now);
            if (last) break;
            u = p[top[u]];
        }
        printf("%lld\n", best);
    }
    return 0;
}
