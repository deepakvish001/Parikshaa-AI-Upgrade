#include <bits/stdc++.h>
using namespace std;

// Flight i goes from from[i] to to[i] for price[i]. Returns the answer for airports 1..n.
vector<long long> cheapestFares(int n, const vector<long long>& fee, const vector<int>& from,
                                const vector<int>& to, const vector<long long>& price) {
    vector<vector<pair<int, long long>>> out(n + 1);
    for (size_t i = 0; i < from.size(); i++) out[from[i]].push_back({to[i], price[i]});
    vector<long long> best(n + 1, -1);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    heap.push({0, 1});
    while (!heap.empty()) {
        auto [cost, u] = heap.top();
        heap.pop();
        if (best[u] >= 0) continue;
        best[u] = cost;  // viz: settle
        long long extra = u != 1 ? fee[u - 1] : 0;
        for (auto& [v, p] : out[u])
            if (best[v] < 0) heap.push({cost + extra + p, v});
    }
    return vector<long long>(best.begin() + 1, best.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> fee(n), price(m);
    vector<int> from(m), to(m);
    for (auto& f : fee) cin >> f;
    for (int i = 0; i < m; i++) cin >> from[i] >> to[i] >> price[i];
    vector<long long> ans = cheapestFares(n, fee, from, to, price);
    for (int i = 0; i < n; i++) cout << ans[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
