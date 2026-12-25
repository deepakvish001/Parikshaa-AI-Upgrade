#include <bits/stdc++.h>
using namespace std;

pair<long long, int> worstRoad(int n, vector<long long> potters, vector<long long> pits, const vector<pair<int, int>>& roads) {
    int m = roads.size();
    vector<int> head(n + 1, 0), nxt(2 * m + 2, 0), to(2 * m + 2, 0);
    for (int i = 0; i < m; i++) {
        auto [u, v] = roads[i];
        int e = 2 * i + 2;
        to[e] = v; nxt[e] = head[u]; head[u] = e;
        to[e + 1] = u; nxt[e + 1] = head[v]; head[v] = e + 1;
    }
    long long allPotters = accumulate(potters.begin(), potters.end(), 0LL);
    long long allPits = accumulate(pits.begin(), pits.end(), 0LL);
    vector<int> order(n + 1, 0), low(n + 1, 0), came(n + 1, 0), at = head, stack = {1};
    int timer = 1, road = 0;
    order[1] = low[1] = 1;
    long long best = 0;
    while (!stack.empty()) {
        int x = stack.back();
        int e = at[x];
        if (e) {
            at[x] = nxt[e];
            int y = to[e], i = e / 2;
            if (i == came[x]) continue;
            if (order[y]) low[x] = min(low[x], order[y]);
            else {
                order[y] = low[y] = ++timer;
                came[y] = i;
                stack.push_back(y);
            }
            continue;
        }
        stack.pop_back();
        if (stack.empty()) break;
        int up = stack.back();
        low[up] = min(low[up], low[x]);
        potters[up] += potters[x];
        pits[up] += pits[x];
        if (low[x] > order[up]) {  // viz: check
            long long p = potters[x], q = pits[x];
            long long lost = p * (allPits - q) + (allPotters - p) * q;
            if (lost > best || (lost == best && lost > 0 && came[x] < road)) {
                best = lost;
                road = came[x];
            }
        }
    }
    return {best, road};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> potters(n + 1, 0), pits(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> potters[i];
    for (int i = 1; i <= n; i++) cin >> pits[i];
    vector<pair<int, int>> roads(m);
    for (auto& [u, v] : roads) cin >> u >> v;
    auto [best, road] = worstRoad(n, potters, pits, roads);
    cout << best << ' ' << road << '\n';
    return 0;
}
