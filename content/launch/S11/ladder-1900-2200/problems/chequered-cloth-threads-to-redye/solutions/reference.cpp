#include <bits/stdc++.h>
using namespace std;

// demands[i] = {r, c, f}. Return one number per demand, -1 for a rejected one.
vector<int> redye(int n, int m, const vector<array<int, 3>>& demands) {
    vector<int> parent(n + m), flip(n + m, 0), zero(n + m, 1), one(n + m, 0), out;
    for (int i = 0; i < n + m; i++) parent[i] = i;
    int total = 0;
    for (auto& [r, c, f] : demands) {
        int u = r - 1, v = n + c - 1, a = 0, b = 0;
        while (parent[u] != u) { a ^= flip[u]; u = parent[u]; }
        while (parent[v] != v) { b ^= flip[v]; v = parent[v]; }
        int d = a ^ b ^ f;
        if (u == v) {
            if (d) {
                out.push_back(-1);  // viz: bad
                continue;
            }
        } else {
            if (zero[u] + one[u] < zero[v] + one[v]) swap(u, v);
            total -= min(zero[u], one[u]) + min(zero[v], one[v]);
            parent[v] = u;
            flip[v] = d;
            zero[u] += d ? one[v] : zero[v];
            one[u] += d ? zero[v] : one[v];
            total += min(zero[u], one[u]);
        }
        out.push_back(total);  // viz: ok
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<array<int, 3>> demands(q);
    for (auto& d : demands) cin >> d[0] >> d[1] >> d[2];
    for (int x : redye(n, m, demands)) cout << x << '\n';
    return 0;
}
