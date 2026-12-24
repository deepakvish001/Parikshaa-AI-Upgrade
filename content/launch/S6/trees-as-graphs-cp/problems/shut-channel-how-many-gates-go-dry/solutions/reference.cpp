#include <bits/stdc++.h>
using namespace std;

struct Rooted {
    vector<int> order, par, up;
};

Rooted rootTree(int n, int root, const vector<int>& u, const vector<int>& v, const vector<int>& w) {
    vector<vector<pair<int, int>>> g(n + 1);
    for (size_t i = 0; i < u.size(); i++) {
        int c = w.empty() ? 1 : w[i];
        g[u[i]].push_back({v[i], c});
        g[v[i]].push_back({u[i], c});
    }
    Rooted t{{root}, vector<int>(n + 1, 0), vector<int>(n + 1, 0)};
    for (size_t h = 0; h < t.order.size(); h++) {
        int x = t.order[h];
        for (auto [y, c] : g[x])
            if (y != t.par[x]) {
                t.par[y] = x;
                t.up[y] = c;
                t.order.push_back(y);
            }
    }
    return t;
}

vector<int> dryGates(int n, const vector<int>& u, const vector<int>& v, const vector<int>& shut) {
    Rooted t = rootTree(n, 1, u, v, {});
    vector<int> size_(n + 1, 1);
    for (int i = n - 1; i > 0; i--) {
        int gate = t.order[i];
        size_[t.par[gate]] += size_[gate];  // viz: add
    }
    vector<int> answer;
    for (int c : shut) {
        int a = u[c - 1], b = v[c - 1];
        answer.push_back(t.par[b] == a ? size_[b] : size_[a]);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> u(n - 1), v(n - 1), shut(q);
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i];
    for (int& c : shut) cin >> c;
    for (int x : dryGates(n, u, v, shut)) cout << x << ' ';
    cout << '\n';
    return 0;
}
