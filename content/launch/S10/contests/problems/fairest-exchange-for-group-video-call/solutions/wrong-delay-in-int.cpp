#include <bits/stdc++.h>
using namespace std;

struct Cables {
    int n;
    vector<array<int, 16>> up;
    vector<int> depth;
    vector<long long> root;

    long long dist(int u, int v) const {
        int a = u, b = v;
        if (depth[a] < depth[b]) swap(a, b);
        for (int j = 0; j < 16; j++)
            if ((depth[a] - depth[b]) >> j & 1) a = up[a][j];
        if (a != b) {
            for (int j = 15; j >= 0; j--)
                if (up[a][j] != up[b][j]) {
                    a = up[a][j];
                    b = up[b][j];
                }
            a = up[a][0];
        }
        return root[u] + root[v] - 2 * root[a];
    }
};

// parent[i] and weight[i] describe the cable of exchange i (i >= 2). Return {host, delay} per call.
vector<pair<int, long long>> relaySpots(const vector<int>& parent, const vector<int>& weight, const vector<vector<int>>& calls) {
    Cables t;
    t.n = (int)parent.size() - 1;
    t.up.assign(t.n + 1, {});
    t.depth.assign(t.n + 1, 0);
    t.root.assign(t.n + 1, 0);
    for (int i = 0; i <= t.n; i++) t.up[i].fill(1);
    for (int i = 2; i <= t.n; i++) {
        t.up[i][0] = parent[i];
        for (int j = 1; j < 16; j++) t.up[i][j] = t.up[t.up[i][j - 1]][j - 1];
        t.root[i] = (int)(t.root[parent[i]] + weight[i]);
        t.depth[i] = t.depth[parent[i]] + 1;
    }
    vector<pair<int, long long>> answers;
    for (const auto& users : calls) {
        int a = users[0];
        long long far = 0;
        for (int user : users) {
            long long d = t.dist(users[0], user);  // viz: reach
            if (d > far) {
                far = d;
                a = user;
            }
        }
        int b = a;
        long long total = 0;
        for (int user : users) {
            long long d = t.dist(a, user);
            if (d > total) {
                total = d;
                b = user;
            }
        }
        if (t.root[a] < t.root[b]) swap(a, b);
        int x = a;
        for (int j = 15; j >= 0; j--)
            if (2 * (t.root[a] - t.root[t.up[x][j]]) <= total) x = t.up[x][j];
        int host = x;
        long long delay = max(t.root[a] - t.root[x], total - (t.root[a] - t.root[x]));
        int above = t.up[x][0];
        long long other = max(t.root[a] - t.root[above], total - (t.root[a] - t.root[above]));
        if (other <= delay) {
            host = above;
            delay = other;
        }
        answers.push_back({host, delay});
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 1), weight(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i] >> weight[i];
    int q;
    cin >> q;
    vector<vector<int>> calls(q);
    for (auto& users : calls) {
        int k;
        cin >> k;
        users.resize(k);
        for (int& user : users) cin >> user;
    }
    for (const auto& answer : relaySpots(parent, weight, calls)) cout << answer.first << ' ' << answer.second << '\n';
    return 0;
}
