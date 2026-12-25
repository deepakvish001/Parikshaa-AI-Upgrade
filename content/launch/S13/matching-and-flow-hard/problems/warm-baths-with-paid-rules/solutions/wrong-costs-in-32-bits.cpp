#include <bits/stdc++.h>
using namespace std;

struct Net {
    vector<vector<int>> graph;
    vector<int> to;
    vector<long long> room, price;
    explicit Net(int n) : graph(n) {}
    void join(int x, int y, long long cap, long long cost) {
        graph[x].push_back(to.size());
        to.push_back(y);
        room.push_back(cap);
        price.push_back(cost);
        graph[y].push_back(to.size());
        to.push_back(x);
        room.push_back(0);
        price.push_back(-cost);
    }
};

// rules: {i, j, c, p} with baths numbered from 1. Return the smallest cost.
long long cheapestSetting(const vector<long long>& a, const vector<long long>& u, const vector<long long>& d,
                          const vector<array<long long, 4>>& rules) {
    int n = a.size(), start = n + 1, stop = n + 2;
    Net net(n + 3);
    for (int i = 0; i < n; i++) {
        net.join(i + 1, 0, u[i], 0);
        net.join(0, i + 1, d[i], 0);
    }
    long long left = 0;
    int total = 0;
    vector<long long> extra(n + 1, 0);
    for (auto [i, j, c, p] : rules) {
        long long value = a[i - 1] - a[j - 1] - c;
        if (value > 0) {
            total += value * p;
            extra[j] += p;
            extra[i] -= p;
            net.join(j, i, p, value);
        } else {
            net.join(i, j, p, -value);
        }
    }
    for (int x = 0; x <= n; x++) {
        if (extra[x] > 0) {
            net.join(start, x, extra[x], 0);
            left += extra[x];
        } else if (extra[x] < 0) {
            net.join(x, stop, -extra[x], 0);
        }
    }
    vector<long long> high(n + 3, 0);
    while (left > 0) {
        vector<long long> dist(n + 3, 1LL << 60);
        vector<int> came(n + 3, -1);
        priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
        dist[start] = 0;
        heap.push({0, start});
        while (!heap.empty()) {
            auto [z, x] = heap.top();
            heap.pop();
            if (z > dist[x]) continue;
            for (int e : net.graph[x]) {
                if (net.room[e] == 0) continue;
                int y = net.to[e];
                long long w = z + high[x] + net.price[e] - high[y];
                if (w < dist[y]) {
                    dist[y] = w;
                    came[y] = e;
                    heap.push({w, y});
                }
            }
        }
        for (int x = 0; x < n + 3; x++) high[x] += min(dist[x], dist[stop]);
        long long push = left;
        for (int x = stop; x != start; x = net.to[came[x] ^ 1]) push = min(push, net.room[came[x]]);
        for (int x = stop; x != start; x = net.to[came[x] ^ 1]) {
            net.room[came[x]] -= push;
            net.room[came[x] ^ 1] += push;
        }
        left -= push;
        total -= push * (high[stop] - high[start]);  // viz: path
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n), u(n), d(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> u[i] >> d[i];
    vector<array<long long, 4>> rules(m);
    for (auto& r : rules) cin >> r[0] >> r[1] >> r[2] >> r[3];
    cout << cheapestSetting(a, u, d, rules) << '\n';
    return 0;
}
