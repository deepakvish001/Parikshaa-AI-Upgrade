#include <bits/stdc++.h>
using namespace std;

// t[i] and c[i] for i = 1..n. edges holds the friend pairs. Return the smallest total cost.
long long cheapestCoupons(int n, const vector<int>& t, const vector<int>& c, const vector<pair<int, int>>& edges) {
    vector<vector<int>> friends(n + 1);
    for (auto& e : edges) {
        friends[e.first].push_back(e.second);
        friends[e.second].push_back(e.first);
    }
    vector<int> parent(n + 1, 0), order = {1};
    for (size_t i = 0; i < order.size(); i++) {
        int v = order[i];
        for (int u : friends[v])
            if (u != parent[v]) {
                parent[u] = v;
                order.push_back(u);
            }
    }
    vector<long long> alone(n + 1, 0), helped(n + 1, 0), after(n + 1, 0);
    vector<vector<long long>> extra(n + 1);
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i];
        sort(extra[v].begin(), extra[v].end());
        vector<long long> prefix = {0};
        for (long long x : extra[v]) prefix.push_back(prefix.back() + x);
        long long answer[2];
        for (int h = 0; h < 2; h++) {
            int need = max(0, t[v] - h);
            long long best = c[v] + after[v];
            if (need < (int)prefix.size()) best = min(best, after[v] + prefix[need]);
            answer[h] = best;
        }
        alone[v] = (int)answer[0], helped[v] = (int)answer[1];
        int p = parent[v];
        if (p) {
            after[p] = (int)(after[p] + helped[v]);
            extra[p].push_back(alone[v] - helped[v]);
        }
    }
    return alone[1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n + 1, 0), c(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> t[i];
    for (int i = 1; i <= n; i++) cin >> c[i];
    vector<pair<int, int>> edges(n - 1);
    for (auto& e : edges) cin >> e.first >> e.second;
    cout << cheapestCoupons(n, t, c, edges) << '\n';
    return 0;
}
