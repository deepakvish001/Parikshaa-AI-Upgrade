#include <bits/stdc++.h>
using namespace std;

struct Path { int a, ca, b, cb; };
static Path joinPath(Path p, Path q) {
    if (p.a < q.a) swap(p, q);
    if (p.a == q.a) {
        p.ca = max(p.ca, q.ca);
        if (q.b > p.b) p.b = q.b, p.cb = q.cb;
        else if (q.b == p.b) p.cb += q.cb;
    } else {
        if (q.a > p.b) p.b = q.a, p.cb = q.ca;
        else if (q.a == p.b) p.cb += q.ca;
    }
    return p;
}
// the first n - 1 roads are the plan. Return {rise, number of swaps}.
pair<long long, long long> cheapestSwaps(int n, int m, const vector<int>& u, const vector<int>& v, const vector<int>& w) {
    const int L = 14;
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        adj[u[i]].push_back({v[i], w[i]});
        adj[v[i]].push_back({u[i], w[i]});
    }
    Path empty{0, 0, 0, 0};
    vector<vector<int>> up(L, vector<int>(n + 1, 1));
    vector<vector<Path>> best(L, vector<Path>(n + 1, empty));
    vector<int> depth(n + 1, 0), order{1};
    for (int h = 0; h < (int)order.size(); h++) {
        int x = order[h];
        for (auto [y, price] : adj[x])
            if (y != up[0][x]) {
                up[0][y] = x;
                depth[y] = depth[x] + 1;
                best[0][y] = {price, 1, 0, 0};
                order.push_back(y);
            }
    }
    for (int k = 1; k < L; k++)
        for (int x = 1; x <= n; x++) {
            up[k][x] = up[k - 1][up[k - 1][x]];
            best[k][x] = joinPath(best[k - 1][x], best[k - 1][up[k - 1][x]]);
        }
    long long rise = -1, ways = 0;
    for (int i = n - 1; i < m; i++) {
        int a = u[i], b = v[i], price = w[i];
        Path path = empty;
        if (depth[a] < depth[b]) swap(a, b);
        for (int k = L - 1; k >= 0; k--)
            if (depth[a] - (1 << k) >= depth[b]) path = joinPath(path, best[k][a]), a = up[k][a];
        if (a != b) {
            for (int k = L - 1; k >= 0; k--)
                if (up[k][a] != up[k][b]) {
                    path = joinPath(path, joinPath(best[k][a], best[k][b]));
                    a = up[k][a];
                    b = up[k][b];
                }
            path = joinPath(path, joinPath(best[0][a], best[0][b]));
        }
        int top = path.a, count = path.ca;  // viz: road
        if (top == price) top = path.b, count = path.cb;
        if (count) {
            if (rise < 0 || price - top < rise) rise = price - top, ways = count;
            else if (price - top == rise) ways += count;
        }
    }
    return {rise, ways};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> u(m), v(m), w(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i] >> w[i];
    auto [rise, ways] = cheapestSwaps(n, m, u, v, w);
    cout << rise << ' ' << ways << '\n';
    return 0;
}
