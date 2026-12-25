#include <bits/stdc++.h>
using namespace std;

// strong components of links[u] = {v, track}; with skipSame a track is not used back
static int parts(int n, const vector<vector<pair<int, int>>>& links, bool skipSame, vector<int>& comp) {
    vector<int> index(n + 1, 0), low(n + 1, 0), pos(n + 1, 0), via(n + 1, -1), todo, stack;
    comp.assign(n + 1, 0);
    int timer = 0, total = 0;
    for (int start = 1; start <= n; start++) {
        if (index[start]) continue;
        todo.push_back(start);
        while (!todo.empty()) {
            int u = todo.back();
            if (!index[u]) {
                index[u] = low[u] = ++timer;
                stack.push_back(u);
            }
            if (pos[u] < (int)links[u].size()) {
                auto [v, e] = links[u][pos[u]++];
                if (skipSame && e == via[u]) continue;
                if (!index[v]) {
                    via[v] = e;
                    todo.push_back(v);
                } else if (!comp[v]) {
                    low[u] = min(low[u], index[v]);
                }
                continue;
            }
            todo.pop_back();
            if (low[u] == index[u]) {
                total++;
                int x;
                do {
                    x = stack.back();
                    stack.pop_back();
                    comp[x] = total;  // viz: close
                } while (x != u);
            }
            if (!todo.empty()) low[todo.back()] = min(low[todo.back()], low[u]);
        }
    }
    return total;
}

// tracks holds {u, v, t}: t = 1 is one-way u to v, t = 2 is two-way. Return {circles, largest}.
pair<int, int> yatraPlan(int n, const vector<array<int, 3>>& tracks) {
    vector<vector<pair<int, int>>> arcs(n + 1), links(n + 1);
    for (int e = 0; e < (int)tracks.size(); e++) {
        auto [u, v, t] = tracks[e];
        arcs[u].push_back({v, e});
        if (t == 2) arcs[v].push_back({u, e});
    }
    vector<int> strong, circle;
    parts(n, arcs, false, strong);
    for (int e = 0; e < (int)tracks.size(); e++) {
        auto [u, v, t] = tracks[e];
        if (strong[u] == strong[v]) {
            links[u].push_back({v, e});
            links[v].push_back({u, e});
        }
    }
    int total = parts(n, links, true, circle);
    vector<int> size(total + 1, 0);
    for (int x = 1; x <= n; x++) size[circle[x]]++;
    return {total, *max_element(size.begin(), size.end())};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> tracks(m);
    for (auto& t : tracks) cin >> t[0] >> t[1] >> t[2];
    auto [circles, largest] = yatraPlan(n, tracks);
    cout << circles << ' ' << largest << '\n';
    return 0;
}
