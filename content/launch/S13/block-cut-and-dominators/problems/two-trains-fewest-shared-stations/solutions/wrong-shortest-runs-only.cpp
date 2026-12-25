#include <bits/stdc++.h>
using namespace std;

// links holds the one-way links {u, v}. Return the sum over all pairs.
long long sharedStations(int n, const vector<pair<int, int>>& links) {
    vector<vector<int>> out(n + 1);
    vector<int> waiting(n + 1, 0), gate(n + 1, 0), depth(n + 1, 0), jump(n + 1, 1), order = {1};
    vector<vector<int>> all(n + 1);
    for (auto [u, v] : links) all[u].push_back(v);
    vector<int> far(n + 1, -1), todo = {1};
    far[1] = 0;
    for (int i = 0; i < (int)todo.size(); i++)
        for (int x : all[todo[i]])
            if (far[x] < 0) {
                far[x] = far[todo[i]] + 1;
                todo.push_back(x);
            }
    for (auto [u, v] : links) {
        if (far[v] != far[u] + 1) continue;
        out[u].push_back(v);
        waiting[v]++;
    }
    auto meet = [&](int a, int b) {
        if (depth[a] < depth[b]) swap(a, b);
        while (depth[a] > depth[b]) a = depth[jump[a]] >= depth[b] ? jump[a] : gate[a];
        while (a != b) {
            if (jump[a] != jump[b]) {
                a = jump[a];
                b = jump[b];
            } else {
                a = gate[a];
                b = gate[b];
            }
        }
        return a;
    };
    for (int i = 0; i < (int)order.size(); i++) {
        int v = order[i];
        if (v != 1) {
            int p = gate[v], q = jump[p];
            depth[v] = depth[p] + 1;  // viz: gate
            jump[v] = depth[p] - depth[q] == depth[q] - depth[jump[q]] ? jump[q] : p;
        }
        for (int x : out[v]) {
            gate[x] = gate[x] == 0 ? v : meet(gate[x], v);
            if (--waiting[x] == 0) order.push_back(x);
        }
    }
    vector<long long> size(n + 1, 1);
    long long total = 0;
    for (int i = n - 1; i > 0; i--) {
        int v = order[i];
        size[gate[v]] += size[v];
        total += size[v] * (size[v] - 1) / 2;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> links(m);
    for (auto& [u, v] : links) cin >> u >> v;
    cout << sharedStations(n, links) << '\n';
    return 0;
}
