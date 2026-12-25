#include <bits/stdc++.h>
using namespace std;

// power is indexed 1..n, each tunnel is {u, v, gap}. Return the smallest total power.
long long leastPower(int n, const vector<int>& power, const vector<array<int, 3>>& tunnels) {
    const long long INF = LLONG_MAX / 4;
    vector<vector<pair<int, int>>> near(n + 1);
    vector<int> room(n + 1, 1);  // channels 1..room[v] are enough for cave v
    for (auto [u, v, gap] : tunnels) {
        near[u].push_back({v, gap});
        near[v].push_back({u, gap});
        room[u] = min(12, room[u] + 2 * gap - 1);
        room[v] = min(12, room[v] + 2 * gap - 1);
    }
    vector<int> parent(n + 1, 0), wall(n + 1, 0), order = {1};
    for (int i = 0; i < (int)order.size(); i++) {
        int v = order[i];
        for (auto [u, gap] : near[v]) {
            if (u == parent[v]) continue;
            parent[u] = v;
            wall[u] = gap;
            order.push_back(u);
        }
    }
    vector<long long> base(n + 1, 0);
    vector<vector<long long>> table(n + 1);
    for (int v = 1; v <= n; v++) table[v].assign(room[v] + 1, 0);
    vector<long long> left, right;
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i], high = room[v], p = parent[v], gap = wall[v];
        left.assign(high + 1, INF);
        right.assign(high + 2, INF);
        for (int c = 1; c <= high; c++) left[c] = min(left[c - 1], table[v][c] += (long long)power[v] * c);
        for (int c = high; c >= 1; c--) right[c] = min(right[c + 1], table[v][c]);
        long long lowest = left[high];
        base[p] += base[v] + lowest;  // viz: hand
        if (p == 0) break;
        for (int c = 1; c <= min(room[p], high + gap - 1); c++) {
            long long a = c > gap ? left[c - gap] : INF;
            long long b = c + gap <= high ? right[c + gap] : INF;
            table[p][c] += min(min(a, b), (long long)1e15) - lowest;
        }
        vector<long long>().swap(table[v]);
    }
    return base[0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> power(n + 1);
    for (int i = 1; i <= n; i++) cin >> power[i];
    vector<array<int, 3>> tunnels(n - 1);
    for (auto& [u, v, gap] : tunnels) cin >> u >> v >> gap;
    cout << leastPower(n, power, tunnels) << '\n';
    return 0;
}
