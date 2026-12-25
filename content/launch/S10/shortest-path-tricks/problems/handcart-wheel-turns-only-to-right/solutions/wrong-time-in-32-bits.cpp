#include <bits/stdc++.h>
using namespace std;

// roads holds {u, v, len, a, b}. Return the fewest seconds, or -1.
long long quickestCart(int n, const vector<array<int, 5>>& roads) {
    if (n == 1) return 0;
    const int full = 360000;
    int ends = 2 * roads.size();
    vector<vector<array<int, 3>>> at(n + 1);
    vector<int> where(ends);
    for (int end = 0; end < ends; end++) {
        const auto& r = roads[end / 2];
        int x = r[end % 2], side = r[3 + end % 2];
        where[end] = x;
        at[x].push_back({side, 1, end});
        at[x].push_back({(side + full / 2) % full, 0, ends + end});
    }
    vector<int> after(2 * ends), turn(2 * ends);
    for (auto& ring : at) {
        sort(ring.begin(), ring.end());
        for (size_t i = 0; i < ring.size(); i++) {
            auto& here = ring[i];
            auto& next_point = ring[(i + 1) % ring.size()];
            after[here[2]] = next_point[2];
            turn[here[2]] = (next_point[0] - here[0] + full) % full;
        }
    }
    vector<long long> dist(2 * ends, LLONG_MAX);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    auto offer = [&](int y, long long d) {
        if (d < dist[y]) {
            dist[y] = d;
            heap.push({d, y});
        }
    };
    for (auto& point : at[1]) offer(point[2], 0);
    while (!heap.empty()) {
        auto [d, x] = heap.top();
        heap.pop();
        if (d > dist[x]) continue;
        if (x >= ends && where[x - ends] == n) return (int)d;
        offer(after[x], d + turn[x]);
        if (x < ends) {
            long long take = d + roads[x / 2][2];  // viz: road
            offer(ends + (x ^ 1), take);
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 5>> roads(m);
    for (auto& r : roads)
        for (int& x : r) cin >> x;
    cout << quickestCart(n, roads) << '\n';
    return 0;
}
