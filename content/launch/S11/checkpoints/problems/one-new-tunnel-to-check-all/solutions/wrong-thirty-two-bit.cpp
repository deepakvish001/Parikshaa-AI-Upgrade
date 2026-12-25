#include <bits/stdc++.h>
using namespace std;

static int root(vector<int>& p, int x) {
    while (p[x] != x) x = p[x] = p[p[x]];
    return x;
}

long long countNewTunnels(int n, const vector<int>& a, const vector<int>& b) {
    vector<int> parent(n + 1), degree(n + 1, 0);
    for (int v = 0; v <= n; v++) parent[v] = v;
    for (size_t i = 0; i < a.size(); i++) {
        degree[a[i]]++;
        degree[b[i]]++;
        int x = root(parent, a[i]), y = root(parent, b[i]);
        if (x != y) {
            parent[x] = y;  // viz: join
        }
    }
    map<int, array<long long, 2>> groups;
    long long odd = 0, busy = 0;
    for (int v = 1; v <= n; v++) {
        if (degree[v] == 0) continue;
        groups[root(parent, v)][degree[v] % 2]++;
        odd += degree[v] % 2;
        busy++;
    }
    int small = n;
    long long N = n, every = (int)((unsigned)small * (unsigned)(small - 1)) / 2, idle = N - busy;
    if (groups.empty()) return every;
    if (groups.size() > 2 || odd > 4) return 0;
    if (groups.size() == 1) {
        long long idlePairs = idle * (idle - 1) / 2;
        long long touching = every - idlePairs;
        if (odd == 0) return touching;
        if (odd == 2) {
            long long even = N - odd;
            return touching - (even * (even - 1) / 2 - idlePairs);
        }
        return odd * (odd - 1) / 2;
    }
    auto g = groups.begin()->second;
    auto h = groups.rbegin()->second;
    long long all = (g[0] + g[1]) * (h[0] + h[1]);
    if (odd == 0) return all;
    if (odd == 2) return all - g[0] * h[0];
    return g[1] * h[1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(m), b(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i];
    cout << countNewTunnels(n, a, b) << '\n';
    return 0;
}
