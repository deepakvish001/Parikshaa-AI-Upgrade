#include <bits/stdc++.h>
using namespace std;

// w[1..n] is the data, dish[s - 1] is '1' for a large dish. Return {s, strain}.
pair<int, long long> bestStation(int n, const vector<long long>& w, const string& dish, const vector<pair<int, int>>& links) {
    vector<vector<int>> near(n + 1);
    for (auto& [u, v] : links) {
        near[u].push_back(v);
        near[v].push_back(u);
    }
    vector<int> parent(n + 1, 0), order = {1};
    for (size_t h = 0; h < order.size(); h++) {
        int x = order[h];
        for (int y : near[x])
            if (y != parent[x]) {
                parent[y] = x;
                order.push_back(y);
            }
    }
    long long total = 0;
    for (long long d : w) total += d;
    vector<int> below(w.begin(), w.end()), heavy(n + 1, 0);
    for (int i = n - 1; i > 0; i--) {
        int x = order[i], p = parent[x];
        below[p] += below[x];  // viz: add
        heavy[p] = max(heavy[p], (int)below[x]);
    }
    int best = 0;
    long long strain = -1;
    for (int s = 1; s <= n; s++) {
        if (dish[s - 1] != '1') continue;
        long long here = max<long long>(heavy[s], (int)total - below[s]);
        if (strain < 0 || here < strain) {
            best = s;
            strain = here;
        }
    }
    return {best, strain};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> w(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> w[i];
    string dish;
    cin >> dish;
    vector<pair<int, int>> links(n - 1);
    for (auto& [u, v] : links) cin >> u >> v;
    auto [s, strain] = bestStation(n, w, dish, links);
    cout << s << ' ' << strain << '\n';
    return 0;
}
