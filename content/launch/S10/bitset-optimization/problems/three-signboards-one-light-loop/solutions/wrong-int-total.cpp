#include <bits/stdc++.h>
using namespace std;

static bitset<3000> near_[3000];

long long cheapestLoop(const vector<long long>& cost, const vector<pair<int, int>>& pairs) {
    int n = cost.size();
    vector<int> order(n), place(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int i, int j) { return cost[i] < cost[j]; });
    for (int p = 0; p < n; p++) place[order[p]] = p;
    for (auto& [u, v] : pairs) {
        near_[place[u - 1]][place[v - 1]] = 1;
        near_[place[v - 1]][place[u - 1]] = 1;
    }
    long long best = -1;
    for (auto& [u, v] : pairs) {
        int x = place[u - 1], y = place[v - 1];
        bitset<3000> both = near_[x] & near_[y];  // viz: wire
        int z = both._Find_first();
        if (z < 3000) {
            long long total = (int)(cost[order[x]] + cost[order[y]] + cost[order[z]]);
            if (best < 0 || total < best) best = total;
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> cost(n);
    for (auto& c : cost) cin >> c;
    vector<pair<int, int>> pairs(m);
    for (auto& [u, v] : pairs) cin >> u >> v;
    cout << cheapestLoop(cost, pairs) << '\n';
    return 0;
}
