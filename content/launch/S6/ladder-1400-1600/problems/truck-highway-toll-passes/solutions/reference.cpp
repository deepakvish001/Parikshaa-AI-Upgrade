#include <bits/stdc++.h>
using namespace std;

// parent[i], toll[i], price[i] are for towns 2..n. trips holds the pairs (u, v).
long long cheapestTolls(int n, int k, const vector<int>& parent, const vector<int>& toll, const vector<int>& price,
                        const vector<pair<int, int>>& trips) {
    vector<int> sz(n + 1, 1), heavy(n + 1, 0), head(n + 1, 1), mark(n + 1, 0);
    for (int i = n; i >= 2; i--) {
        int p = parent[i];
        sz[p] += sz[i];
        if (heavy[p] == 0 || sz[i] > sz[heavy[p]]) heavy[p] = i;
    }
    for (int i = 2; i <= n; i++) head[i] = heavy[parent[i]] == i ? head[parent[i]] : i;
    for (auto [u, v] : trips) {
        int a = u, b = v;
        while (head[a] != head[b]) {
            if (head[a] > head[b]) a = parent[head[a]];
            else b = parent[head[b]];
        }
        mark[u]++;
        mark[v]++;
        mark[min(a, b)] -= 2;
    }
    long long total = 0;
    vector<long long> savings;
    for (int i = n; i >= 2; i--) {
        mark[parent[i]] += mark[i];
        long long pay = (long long)mark[i] * toll[i];
        total += pay;
        savings.push_back(max(0LL, pay - price[i]));  // viz: road
    }
    sort(savings.rbegin(), savings.rend());
    for (int j = 0; j < k; j++) total -= savings[j];
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, k;
    cin >> n >> q >> k;
    vector<int> parent(n + 1, 0), toll(n + 1, 0), price(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i] >> toll[i] >> price[i];
    vector<pair<int, int>> trips(q);
    for (auto& [u, v] : trips) cin >> u >> v;
    cout << cheapestTolls(n, k, parent, toll, price, trips) << '\n';
    return 0;
}
