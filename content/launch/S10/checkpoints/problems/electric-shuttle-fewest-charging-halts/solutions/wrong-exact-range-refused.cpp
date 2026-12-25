#include <bits/stdc++.h>
using namespace std;

// parent[i] and length[i] describe the road above stop i, for i = 2..n.
vector<int> chargeCounts(int n, long long r, const vector<int>& parent, const vector<long long>& length, const vector<pair<int, int>>& queries) {
    const int LV = 15;
    vector<int> depth(n + 1, 0);
    vector<long long> dist(n + 1, 0);
    vector<vector<int>> up(LV, vector<int>(n + 1, 1)), jump(LV, vector<int>(n + 1, 1));
    for (int i = 2; i <= n; i++) {
        depth[i] = depth[parent[i]] + 1;
        dist[i] = dist[parent[i]] + length[i];
        up[0][i] = parent[i];
    }
    for (int j = 1; j < LV; j++)
        for (int i = 1; i <= n; i++) up[j][i] = up[j - 1][up[j - 1][i]];
    for (int v = 2; v <= n; v++) {
        int u = v;
        for (int j = LV - 1; j >= 0; j--)
            if (dist[v] - dist[up[j][u]] < r || (j == 0 && u == v)) u = up[j][u];
        jump[0][v] = u;
    }
    for (int j = 1; j < LV; j++)
        for (int i = 1; i <= n; i++) jump[j][i] = jump[j - 1][jump[j - 1][i]];
    vector<int> answers;
    for (auto [a, b] : queries) {
        int x = a, y = b;
        if (depth[x] < depth[y]) swap(x, y);
        for (int j = LV - 1; j >= 0; j--)
            if (depth[x] - (1 << j) >= depth[y]) x = up[j][x];
        for (int j = LV - 1; j >= 0; j--)
            if (up[j][x] != up[j][y]) {
                x = up[j][x];
                y = up[j][y];
            }
        int top = x == y ? x : up[0][x];
        long long low = dist[top];
        int drives = 0, ends[2] = {a, b};
        for (int& end : ends)
            for (int j = LV - 1; j >= 0; j--)
                if (dist[jump[j][end]] > low) {
                    end = jump[j][end];
                    drives += 1 << j;  // viz: climb
                }
        long long rest = dist[ends[0]] + dist[ends[1]] - 2 * low;
        if (rest > 0) drives += rest <= r ? 1 : 2;
        answers.push_back(max(0, drives - 1));  // viz: top
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long r;
    cin >> n >> q >> r;
    vector<int> parent(n + 1, 0);
    vector<long long> length(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i] >> length[i];
    vector<pair<int, int>> queries(q);
    for (auto& [a, b] : queries) cin >> a >> b;
    for (int x : chargeCounts(n, r, parent, length, queries)) cout << x << '\n';
    return 0;
}
