#include <bits/stdc++.h>
using namespace std;

// leg i goes a[i] to b[i]; no two steep legs in a row. Return {shortest length, routes mod 1000000007} or {-1, 0}.
pair<long long, long long> shortestWalk(int n, const vector<int>& a, const vector<int>& b,
                                        const vector<int>& len, const vector<int>& steep) {
    const long long mod = 1000000007, far = LLONG_MAX / 2;
    int m = a.size();
    vector<vector<int>> out(n + 1);
    vector<int> waiting(n + 1, 0), order;
    for (int i = 0; i < m; i++) {
        out[a[i]].push_back(i);
        waiting[b[i]]++;
    }
    vector<long long> dist[2], ways[2];
    for (int t = 0; t < 2; t++) {
        dist[t].assign(n + 1, far);
        ways[t].assign(n + 1, 0);
    }
    dist[0][1] = 0;
    ways[0][1] = 1;
    for (int u = 1; u <= n; u++)
        if (waiting[u] == 0) order.push_back(u);
    for (size_t head = 0; head < order.size(); head++) {
        int u = order[head];
        for (int i : out[u]) {
            int v = b[i], h = steep[i];
            for (int last = 0; last < 2; last++) {
                if (ways[last][u] == 0 || (last && h)) continue;
                long long total = dist[last][u] + len[i];
                if (total < dist[h][v]) {
                    dist[h][v] = total;
                    ways[h][v] = ways[last][u];
                } else if (total == dist[h][v]) {
                    ways[h][v] = (ways[h][v] + ways[last][u]) % mod;
                }
            }
            if (--waiting[v] == 0) order.push_back(v);  // viz: leg
        }
    }
    long long best = std::min(dist[0][n], dist[1][n]);
    if (best == far) return {-1, 0};
    long long count = 0;
    for (int t = 0; t < 2; t++)
        if (dist[t][n] == best) count = (count + ways[t][n]) % mod;
    return {best, count};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(m), b(m), len(m), steep(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i] >> len[i] >> steep[i];
    auto [best, count] = shortestWalk(n, a, b, len, steep);
    if (best < 0) cout << -1 << '\n';
    else cout << best << ' ' << count << '\n';
    return 0;
}
