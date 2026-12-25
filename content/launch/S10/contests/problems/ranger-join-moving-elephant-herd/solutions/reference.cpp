#include <bits/stdc++.h>
using namespace std;

// parent[i] is the camp that camp i is joined to, for i = 2..n. Each query is {a, b, c}.
vector<int> firstMeeting(int n, const vector<int>& parent, const vector<array<int, 3>>& queries) {
    vector<int> depth(n + 1, 0), sz(n + 1, 1), heavy(n + 1, 0), head(n + 1, 1);
    for (int i = 2; i <= n; i++) depth[i] = depth[parent[i]] + 1;
    for (int i = n; i >= 2; i--) {
        int p = parent[i];
        sz[p] += sz[i];
        if (heavy[p] == 0 || sz[i] > sz[heavy[p]]) heavy[p] = i;
    }
    for (int i = 2; i <= n; i++) head[i] = heavy[parent[i]] == i ? head[parent[i]] : i;
    auto dist = [&](int u, int v) {
        int total = depth[u] + depth[v];
        while (head[u] != head[v]) {
            if (depth[head[u]] < depth[head[v]]) swap(u, v);
            u = parent[head[u]];
        }
        return total - 2 * min(depth[u], depth[v]);
    };
    vector<int> answers;
    for (auto& [a, b, c] : queries) {
        int x = dist(a, c);
        int answer = dist(c, b) <= dist(a, b) ? (x + 1) / 2 : -1;
        answers.push_back(answer);  // viz: ask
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
    vector<array<int, 3>> queries(q);
    for (auto& e : queries) cin >> e[0] >> e[1] >> e[2];
    for (int answer : firstMeeting(n, parent, queries)) cout << answer << '\n';
    return 0;
}
