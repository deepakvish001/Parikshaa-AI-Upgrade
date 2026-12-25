#include <bits/stdc++.h>
using namespace std;

// paths holds {u, v, w}, one way from u to v. Return {entrance, cost}.
pair<int, long long> bestGate(int n, const vector<array<int, 3>>& paths) {
    vector<vector<array<int, 3>>> adj(n + 1);
    for (auto& e : paths) {
        adj[e[0]].push_back({e[1], e[2], 0});
        adj[e[1]].push_back({e[0], e[2], 1});
    }
    vector<int> par(n + 1, 0), pw(n + 1, 0), up(n + 1, 0), order{1};
    for (int i = 0; i < (int)order.size(); i++) {
        int x = order[i];
        for (auto& e : adj[x]) {
            int y = e[0];
            if (y == par[x]) continue;
            par[y] = x;
            pw[y] = e[1];
            up[y] = e[2];
            order.push_back(y);
        }
    }
    vector<long long> total(n + 1, 0);
    vector<int> sub(n + 1, 0), first(n + 1, 0), second(n + 1, 0), down(n + 1, 0), side(n + 1, 0);
    for (int x = 2; x <= n; x++)
        if (up[x]) {
            total[1] += pw[x];
            sub[x] = pw[x];
        }
    for (int i = n - 1; i > 0; i--) {
        int x = order[i], p = par[x];
        sub[x] = std::max(sub[x], first[x]);
        if (sub[x] > first[p]) {
            second[p] = first[p];
            first[p] = sub[x];
        } else {
            second[p] = std::max(second[p], sub[x]);
        }
    }
    for (int i = 1; i < n; i++) {
        int x = order[i], p = par[x];
        if (up[x]) {
            total[x] = total[p] - pw[x];
            down[x] = down[p];
        } else {
            total[x] = total[p] + pw[x];
            down[x] = std::max(down[p], pw[x]);
        }
        side[x] = std::max(side[p], sub[x] == first[p] ? second[p] : first[p]);  // viz: move
    }
    int best = 0;
    long long cost = 0;
    for (int x = 1; x <= n; x++) {
        long long here = total[x] - std::max({down[x], side[x], first[x]});
        if (best == 0 || here < cost) {
            best = x;
            cost = here;
        }
    }
    return {best, cost};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 3>> paths(n - 1);
    for (auto& e : paths) cin >> e[0] >> e[1] >> e[2];
    auto [gate, cost] = bestGate(n, paths);
    cout << gate << ' ' << cost << '\n';
    return 0;
}
