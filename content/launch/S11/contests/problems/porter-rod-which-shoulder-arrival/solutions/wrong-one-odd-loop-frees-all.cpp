#include <bits/stdc++.h>
using namespace std;

// lane i joins a[i] and b[i]. Return a string of n letters from L, R, B.
string shoulders(int n, int m, const vector<int>& a, const vector<int>& b) {
    vector<vector<int>> g(n + 1);
    for (int i = 0; i < m; i++) {
        g[a[i]].push_back(b[i]);
        g[b[i]].push_back(a[i]);
    }
    vector<int> num(n + 1), low(n + 1), odd(n + 1), par(n + 1), nxt(n + 1), st{1};
    vector<pair<int, int>> edges;
    struct Block { int top; bool bad; vector<int> inside; };
    vector<Block> blocks;
    int clk = 1;
    num[1] = low[1] = 1;
    while (!st.empty()) {
        int u = st.back();
        if (nxt[u] < (int)g[u].size()) {
            int v = g[u][nxt[u]++];
            if (!num[v]) {
                num[v] = low[v] = ++clk;
                par[v] = u;
                odd[v] = odd[u] ^ 1;
                edges.push_back({u, v});
                st.push_back(v);
            } else if (v != par[u] && num[v] < num[u]) {
                edges.push_back({u, v});
                low[u] = min(low[u], num[v]);
            }
            continue;
        }
        st.pop_back();
        int p = par[u];
        if (!p) continue;
        low[p] = min(low[p], low[u]);
        if (low[u] >= num[p]) {
            Block block{p, false, {}};
            while (true) {
                auto [x, y] = edges.back();
                edges.pop_back();
                if (odd[x] == odd[y]) block.bad = true;
                if (par[y] == x) block.inside.push_back(y);
                if (x == p && y == u) break;
            }
            blocks.push_back(block);
        }
    }
    vector<char> open(n + 1, 0);
    bool any = false;
    for (auto& block : blocks) any = any || block.bad;
    for (int i = (int)blocks.size() - 1; i >= 0; i--)
        for (int x : blocks[i].inside) open[x] = any;  // viz: pass
    string result;
    for (int x = 1; x <= n; x++) result += open[x] ? 'B' : (odd[x] ? 'R' : 'L');
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(m), b(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i];
    cout << shoulders(n, m, a, b) << '\n';
    return 0;
}
