#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> p(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> p[i];
    vector<long long> start(n + 1, 0), speed(n + 1, 0);
    for (long long now = 1; now <= q; now++) {
        int kind, u, v;
        cin >> kind >> u >> v;
        if (kind == 1) {
            start[u] += (speed[u] - v) * now;
            speed[u] = v;
            continue;
        }
        long long best = start[u] + speed[u] * now;
        while (u != v) {
            int& x = u > v ? u : v;
            best = max(best, start[x] + speed[x] * now);
            x = p[x];
        }
        best = max(best, start[u] + speed[u] * now);
        cout << best << '\n';
    }
    return 0;
}
