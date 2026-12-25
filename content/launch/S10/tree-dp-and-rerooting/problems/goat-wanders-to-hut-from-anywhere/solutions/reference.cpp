#include <bits/stdc++.h>
using namespace std;

// trails holds {u, v, t, w}. Return n expected times for villages 1..n.
vector<double> wanderTimes(int n, const vector<int>& huts, const vector<array<int, 4>>& trails) {
    vector<vector<pair<int, int>>> near(n + 1);
    vector<double> top(n + 1, 0), away(n + 1, 0), a(n + 1, 0), b(n + 1, 0), open(n + 1, 0), answer(n + 1, 0);
    for (auto [u, v, t, w] : trails) {
        near[u].push_back({v, w});
        near[v].push_back({u, w});
        top[u] += (double)t * w;
        top[v] += (double)t * w;
    }
    vector<char> hut(n + 1, 0);
    for (int h : huts) hut[h] = 1;
    vector<int> parent(n + 1, 0), up(n + 1, 0), order{1};
    for (int i = 0; i < (int)order.size(); i++) {
        int u = order[i];
        for (auto [v, w] : near[u])
            if (v != parent[u]) {
                parent[v] = u;
                up[v] = w;
                order.push_back(v);
            }
    }
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i], p = parent[v];
        if (hut[v]) {
            open[v] = 1;
        } else {
            double below = up[v] + away[v];
            if (below > 0) a[v] = top[v] / below, b[v] = up[v] / below, open[v] = away[v] / below;
        }
        if (p) {
            top[p] += up[v] * a[v];  // viz: fold
            away[p] += up[v] * open[v];
        }
    }
    for (int v : order) answer[v] = a[v] + b[v] * answer[parent[v]];  // viz: fill
    return vector<double>(answer.begin() + 1, answer.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> huts(k);
    for (int& h : huts) cin >> h;
    vector<array<int, 4>> trails(n - 1);
    for (auto& e : trails) cin >> e[0] >> e[1] >> e[2] >> e[3];
    for (double x : wanderTimes(n, huts, trails)) printf("%.9f ", x);
    printf("\n");
    return 0;
}
