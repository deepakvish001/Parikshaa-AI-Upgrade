#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    vector<int> from(m + 1), to(m + 1);
    vector<vector<int>> near(n + 1);
    for (int i = 1; i <= m; i++) {
        scanf("%d %d", &from[i], &to[i]);
        near[from[i]].push_back(to[i]);
        near[to[i]].push_back(from[i]);
    }
    vector<char> closed(m + 1, 0);
    vector<long long> cars(n + 1, 0);
    while (q--) {
        int what, v, x;
        scanf("%d %d", &what, &v);
        if (what == 1) {
            scanf("%d", &x);
            for (int w : near[v]) cars[w] += x;
        } else if (what == 2) {
            long long total = 0;
            for (int w : near[v]) total += cars[w];
            printf("%lld\n", total);
        } else {
            int a = from[v], b = to[v];
            for (int side = 0; side < 2; side++) {
                if (closed[v]) near[a].push_back(b);
                else {
                    auto place = find(near[a].begin(), near[a].end(), b);
                    *place = near[a].back();
                    near[a].pop_back();
                }
                swap(a, b);
            }
            closed[v] ^= 1;
        }
    }
}
