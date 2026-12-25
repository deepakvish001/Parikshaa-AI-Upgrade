#include <bits/stdc++.h>
using namespace std;

vector<long long> pipeLoads(int n, int k, const vector<int>& u, const vector<int>& v, const vector<int>& len) {
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int e = 0; e < n - 1; e++) {
        adj[u[e]].push_back({v[e], e});
        adj[v[e]].push_back({u[e], e});
    }
    vector<char> gone(n + 1, 0);
    vector<int> up(n + 1, 0), pe(n + 1, 0), sz(n + 1, 0), part;
    auto walk = [&](int root, int parent) {
        up[root] = parent;
        part.assign(1, root);
        for (size_t i = 0; i < part.size(); i++) {
            int x = part[i];
            for (auto [y, e] : adj[x])
                if (y != up[x] && !gone[y]) {
                    up[y] = x;
                    pe[y] = e;
                    part.push_back(y);
                }
        }
    };
    auto centreOf = [&](int start) {
        walk(start, 0);
        for (int x : part) sz[x] = 1;
        for (int i = (int)part.size() - 1; i >= 0; i--) {
            int x = part[i];
            if (2 * sz[x] >= (int)part.size()) return x;
            sz[up[x]] += sz[x];
        }
        return start;
    };
    vector<long long> load(n - 1, 0), have(n + 1, 0);
    vector<int> far(n + 1, 0), todo(1, 1);
    while (!todo.empty()) {
        int start = todo.back();
        todo.pop_back();
        int c = centreOf(start);
        gone[c] = 1;
        far[c] = 0;
        vector<int> every{0};
        vector<pair<vector<int>, vector<int>>> arms;
        for (auto [b, first] : adj[c]) {
            if (gone[b]) continue;
            pe[b] = first;
            walk(b, c);
            vector<int> own;
            for (int x : part) {
                far[x] = far[up[x]] + len[pe[x]];
                own.push_back(far[x]);
            }
            sort(own.begin(), own.end());
            every.insert(every.end(), own.begin(), own.end());
            arms.push_back({part, own});
            todo.push_back(b);
        }
        sort(every.begin(), every.end());
        for (auto& [branch, own] : arms) {
            for (int x : branch) {
                int room = k - far[x];
                have[x] = (upper_bound(every.begin(), every.end(), room) - every.begin()) - (upper_bound(own.begin(), own.end(), room) - own.begin());
            }
            for (int i = (int)branch.size() - 1; i >= 0; i--) {
                int x = branch[i];
                load[pe[x]] += have[x];  // viz: up
                if (up[x] != c) have[up[x]] += have[x];
            }
        }
    }
    return load;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> u(n - 1), v(n - 1), len(n - 1);
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i] >> len[i];
    auto load = pipeLoads(n, k, u, v, len);
    for (size_t i = 0; i < load.size(); i++) cout << load[i] << (i + 1 < load.size() ? ' ' : '\n');
    return 0;
}
