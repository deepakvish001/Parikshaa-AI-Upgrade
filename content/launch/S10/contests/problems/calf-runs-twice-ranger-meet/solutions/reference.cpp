#include <bits/stdc++.h>
using namespace std;

// to[i] is where the trail from clearing i leads (1-based). Return one answer per (a, b).
vector<int> firstMeet(int n, const vector<int>& to, const vector<pair<int, int>>& queries) {
    vector<int> indeg(n + 1, 0), order, depth(n + 1, 0), loop(n + 1, 0), place(n + 1, 0), len(n + 1, 0);
    for (int v = 1; v <= n; v++) indeg[to[v]]++;
    for (int v = 1; v <= n; v++)
        if (indeg[v] == 0) order.push_back(v);
    for (size_t i = 0; i < order.size(); i++) {
        int w = to[order[i]];
        if (--indeg[w] == 0) order.push_back(w);
    }
    for (int v = 1; v <= n; v++) {
        if (indeg[v] > 0 && loop[v] == 0) {
            int u = v, k = 0;
            while (loop[u] == 0) {
                loop[u] = v;
                place[u] = k++;
                u = to[u];
            }
            len[v] = k;
        }
    }
    for (int i = (int)order.size() - 1; i >= 0; i--) {
        int v = order[i];
        depth[v] = depth[to[v]] + 1;
        loop[v] = loop[to[v]];
        place[v] = place[to[v]];
    }
    vector<vector<int>> up(17, to);
    for (int j = 1; j < 17; j++)
        for (int v = 1; v <= n; v++) up[j][v] = up[j - 1][up[j - 1][v]];
    auto walk = [&](int v, int steps) {
        for (int j = 0; steps > 0; j++, steps >>= 1)
            if (steps & 1) v = up[j][v];
        return v;
    };
    vector<int> out;
    for (auto [a, b] : queries) {
        int meet = -1;
        if (loop[a] == loop[b]) {
            int da = depth[a], db = depth[b];
            int early = db - da;
            if (early >= 0 && early < da && walk(a, early) == walk(b, 2 * early)) {
                meet = early;
            } else {
                int length = len[loop[a]];
                int start = max(da, (db + 1) / 2);
                int want = (place[a] - da) - (place[b] - db);
                meet = start + ((want - start) % length + length) % length;
            }
        }
        out.push_back(meet);  // viz: ask
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> to(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> to[i];
    vector<pair<int, int>> queries(q);
    for (auto& [a, b] : queries) cin >> a >> b;
    for (int x : firstMeet(n, to, queries)) cout << x << '\n';
    return 0;
}
