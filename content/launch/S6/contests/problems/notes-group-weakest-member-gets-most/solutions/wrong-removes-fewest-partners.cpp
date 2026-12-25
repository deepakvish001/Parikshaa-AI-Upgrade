#include <bits/stdc++.h>
using namespace std;

// pair i joins students a[i] and b[i] with w[i] pages (i = 0..m-1). Return {strength, students}.
pair<long long, int> bestGroup(int n, int m, const vector<int>& a, const vector<int>& b, const vector<int>& w) {
    vector<vector<pair<int, int>>> near(n + 1);
    vector<long long> support(n + 1, 0);
    for (int i = 0; i < m; i++) {
        near[a[i]].push_back({b[i], w[i]});
        near[b[i]].push_back({a[i], w[i]});
        support[a[i]] += w[i];
        support[b[i]] += w[i];
    }
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    vector<long long> partners(n + 1, 0);
    for (int i = 1; i <= n; i++) partners[i] = near[i].size();
    for (int i = 1; i <= n; i++) heap.push({partners[i], i});
    vector<char> gone(n + 1, 0);
    long long best = -1;
    int size = 0, left = n;
    while (left) {
        auto [low, u] = heap.top();
        heap.pop();
        if (gone[u] || low != partners[u]) continue;
        if (support[u] > best) {
            best = support[u], size = left;
        }
        gone[u] = 1;
        left--;  // viz: remove
        for (auto [v, pages] : near[u]) {
            if (gone[v]) continue;
            support[v] -= pages;
            partners[v]--;
            heap.push({partners[v], v});
        }
    }
    return {best, size};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(m), b(m), w(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i] >> w[i];
    auto [best, size] = bestGroup(n, m, a, b, w);
    cout << best << ' ' << size << '\n';
    return 0;
}
