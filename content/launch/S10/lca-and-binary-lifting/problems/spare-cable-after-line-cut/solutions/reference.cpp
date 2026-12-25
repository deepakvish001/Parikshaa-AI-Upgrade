#include <bits/stdc++.h>
using namespace std;

// plans holds {x, a, b, u, v, k}. Return one pole (or -1) per plan.
vector<int> poleAfter(int n, const vector<int>& parent, const vector<array<int, 6>>& plans) {
    vector<int> depth(n + 1, 0);
    vector<vector<int>> up(16, vector<int>(n + 1, 1));
    for (int i = 2; i <= n; i++) {
        depth[i] = depth[parent[i]] + 1;
        up[0][i] = parent[i];
    }
    for (int j = 1; j < 16; j++)
        for (int i = 1; i <= n; i++) up[j][i] = up[j - 1][up[j - 1][i]];
    auto climb = [&](int node, int steps) {
        for (int j = 0; j < 16; j++)
            if (steps >> j & 1) node = up[j][node];
        return node;
    };
    auto meet = [&](int a, int b) {
        if (depth[a] < depth[b]) swap(a, b);
        a = climb(a, depth[a] - depth[b]);
        if (a == b) return a;
        for (int j = 15; j >= 0; j--)
            if (up[j][a] != up[j][b]) { a = up[j][a]; b = up[j][b]; }
        return up[0][a];
    };
    auto below = [&](int node, int x) { return depth[node] >= depth[x] && climb(node, depth[node] - depth[x]) == x; };
    auto walk = [&](int s, int t, int k) {
        int top = meet(s, t);
        int first = depth[s] - depth[top], length = first + depth[t] - depth[top];
        if (k > length) return -1;
        return k <= first ? climb(s, k) : climb(t, length - k);
    };
    vector<int> answers;
    for (const auto& [x, a, b, u, v, k] : plans) {
        bool side = below(u, x);
        int answer = -1;
        if (side == below(v, x)) answer = walk(u, v, k);
        else if (below(a, x) != below(b, x)) {
            int near = a, far = b;
            if (below(a, x) != side) swap(near, far);
            int first = depth[u] + depth[near] - 2 * depth[meet(u, near)];
            answer = k <= first ? walk(u, near, k) : walk(far, v, k - first - 1);
        }
        answers.push_back(answer);  // viz: plan
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    vector<array<int, 6>> plans(q);
    for (auto& plan : plans)
        for (int& value : plan) cin >> value;
    for (int answer : poleAfter(n, parent, plans)) cout << answer << '\n';
    return 0;
}
