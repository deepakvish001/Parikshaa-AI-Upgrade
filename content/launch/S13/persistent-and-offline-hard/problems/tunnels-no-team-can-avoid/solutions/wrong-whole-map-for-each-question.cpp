#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m, q;
    scanf("%d %d %d", &n, &m, &q);
    vector<array<int, 2>> t(m);
    vector<vector<int>> near(n + 1);
    for (int i = 0; i < m; i++) {
        scanf("%d %d", &t[i][0], &t[i][1]);
        near[t[i][0]].push_back(i);
        near[t[i][1]].push_back(i);
    }
    vector<int> seen(n + 1), low(n + 1), above(n + 1), spot(n + 1), weak(n + 1);
    while (q--) {
        int kind, a, b;
        scanf("%d %d", &kind, &a);
        if (kind == 2) {
            for (int x : t[a - 1]) near[x].erase(find(near[x].begin(), near[x].end(), a - 1));
            continue;
        }
        scanf("%d", &b);
        if (kind == 1) {
            near[a].push_back((int)t.size());
            near[b].push_back((int)t.size());
            t.push_back({a, b});
            continue;
        }
        fill(seen.begin(), seen.end(), 0);
        fill(spot.begin(), spot.end(), 0);
        int clock = 0;
        vector<int> way{a};
        seen[a] = low[a] = ++clock;
        above[a] = -1;
        weak[a] = 0;
        vector<int> order{a}, over(n + 1, 0);
        while (!way.empty()) {
            int u = way.back();
            if (spot[u] < (int)near[u].size()) {
                int i = near[u][spot[u]++];
                if (i == above[u]) continue;
                int v = t[i][0] ^ t[i][1] ^ u;
                if (seen[v]) {
                    low[u] = min(low[u], seen[v]);
                } else {
                    seen[v] = low[v] = ++clock;
                    above[v] = i;
                    over[v] = u;
                    order.push_back(v);
                    way.push_back(v);
                }
            } else {
                way.pop_back();
                if (!way.empty()) low[way.back()] = min(low[way.back()], low[u]);
            }
        }
        if (!seen[b]) {
            puts("-1");
            continue;
        }
        int answer = 0;
        for (int x = b; x != a; x = over[x]) answer += low[x] == seen[x];
        printf("%d\n", answer);
    }
    return 0;
}
