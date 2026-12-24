#include <bits/stdc++.h>
using namespace std;

// roads[i] is {u, v, len}.
long long cheapestTrip(int n, const vector<int>& rate, const vector<long long>& price,
                       const vector<array<int, 3>>& roads) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (auto& road : roads) {
        near[road[0]].push_back({road[1], road[2]});
        near[road[1]].push_back({road[0], road[2]});
    }
    vector<int> seen(n + 1, 0);
    priority_queue<tuple<long long, int, int>, vector<tuple<long long, int, int>>, greater<tuple<long long, int, int>>> heap;
    heap.push({0, 1, 10});
    while (!heap.empty()) {
        auto [cost, u, k] = heap.top();
        heap.pop();
        if (seen[u] >> k & 1) continue;
        seen[u] |= 1 << k;  // viz: settle
        if (u == n) return cost;
        int r = rate[u - 1];
        if (k == 10 && r && !(seen[u] >> r & 1)) heap.push({cost + price[u - 1], u, r});
        for (auto [v, length] : near[u])
            if (!(seen[v] >> k & 1)) heap.push({cost + (long long)length * k, v, k});
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> rate(n);
    vector<long long> price(n);
    for (int i = 0; i < n; i++) cin >> rate[i] >> price[i];
    vector<array<int, 3>> roads(m);
    for (auto& road : roads) cin >> road[0] >> road[1] >> road[2];
    cout << cheapestTrip(n, rate, price, roads) << '\n';
    return 0;
}
