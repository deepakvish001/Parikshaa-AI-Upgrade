#include <bits/stdc++.h>
using namespace std;

// price[1..n] are pump prices, roads are {u, v, len}. Return the least money, or -1.
long long fullTankTrip(int n, int cap, const vector<int>& price, const vector<array<int, 3>>& roads) {
    vector<vector<pair<int, int>>> graph(n + 1);
    for (auto [u, v, w] : roads) {
        graph[u].push_back({v, w});
        graph[v].push_back({u, w});
    }
    int size = cap + 1;
    vector<long long> money((n + 1) * size, -1);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> heap;
    money[size] = 0;
    heap.push({0, size});
    while (!heap.empty()) {
        auto [d, state] = heap.top();
        heap.pop();
        if (d > money[state]) continue;
        int u = state / size, f = state % size;
        if (u == n) return d;
        if (f < cap) {
            long long nd = d + (long long)price[u] * (cap - f);
            int into = u * size + cap;
            if (money[into] == -1 || nd < money[into]) {
                money[into] = nd;  // viz: fill
                heap.push({nd, into});
            }
        }
        for (auto [v, w] : graph[u]) {
            if (w > f) continue;
            int into = v * size + f - w;
            if (money[into] == -1 || d < money[into]) {
                money[into] = d;  // viz: drive
                heap.push({d, into});
            }
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, cap;
    cin >> n >> m >> cap;
    vector<int> price(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> price[i];
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    cout << fullTankTrip(n, cap, price, roads) << '\n';
    return 0;
}
