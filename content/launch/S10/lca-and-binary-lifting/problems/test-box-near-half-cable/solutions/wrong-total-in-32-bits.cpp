#include <bits/stdc++.h>
using namespace std;

static int up[17][40005];
static int depthOf[40005];
static long long distOf[40005];
static int levels;

static int meet(int a, int b) {
    if (depthOf[a] < depthOf[b]) swap(a, b);
    int d = depthOf[a] - depthOf[b];
    for (int k = 0; k < levels; k++)
        if (d >> k & 1) a = up[k][a];
    if (a == b) return a;
    for (int k = levels - 1; k >= 0; k--)
        if (up[k][a] != up[k][b]) {
            a = up[k][a];
            b = up[k][b];
        }
    return up[0][a];
}

// parent[i] and length[i] describe the cable above pole i. Return one pole per query.
vector<int> testPoles(int n, const vector<int>& parent, const vector<int>& length, const vector<pair<int, int>>& queries) {
    levels = 1;
    while ((1 << levels) <= n) levels++;
    up[0][1] = 1;
    for (int i = 2; i <= n; i++) {
        up[0][i] = parent[i];
        depthOf[i] = depthOf[parent[i]] + 1;
        distOf[i] = distOf[parent[i]] + length[i];
    }
    for (int k = 1; k < levels; k++)
        for (int i = 1; i <= n; i++) up[k][i] = up[k - 1][up[k - 1][i]];
    vector<int> answers;
    for (auto [u, v] : queries) {
        int top = meet(u, v);
        long long total = distOf[u] + distOf[v] - 2 * distOf[top];
        bool fromU = 2 * (distOf[u] - distOf[top]) >= total;
        int start = fromU ? u : v;
        int x = start;
        for (int k = levels - 1; k >= 0; k--) {
            int y = up[k][x];
            if ((int)(2u * (unsigned)(distOf[start] - distOf[y])) <= total) x = y;  // viz: jump
        }
        int above = up[0][x];
        long long here = total - 2 * (distOf[start] - distOf[x]);
        long long nextGap = 2 * (distOf[start] - distOf[above]) - total;
        if (above != x && (nextGap < here || (nextGap == here && !fromU))) x = above;
        answers.push_back(x);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), length(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 2; i <= n; i++) cin >> length[i];
    vector<pair<int, int>> queries(q);
    for (auto& [u, v] : queries) cin >> u >> v;
    for (int pole : testPoles(n, parent, length, queries)) cout << pole << '\n';
    return 0;
}
