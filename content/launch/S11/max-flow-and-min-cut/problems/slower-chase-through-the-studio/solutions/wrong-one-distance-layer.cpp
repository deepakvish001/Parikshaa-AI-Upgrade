#include <bits/stdc++.h>
using namespace std;

struct Net {
    vector<int> head, nxt, to, level, it;
    vector<long long> cap;
    Net(int size) : head(size, -1), level(size), it(size) {}
    void half(int u, int v, long long c) {
        to.push_back(v);
        cap.push_back(c);
        nxt.push_back(head[u]);
        head[u] = (int)to.size() - 1;
    }
    void add(int u, int v, long long c, long long back = 0) {
        half(u, v, c);
        half(v, u, back);
    }
    bool layers(int s, int t) {
        fill(level.begin(), level.end(), -1);
        level[s] = 0;
        vector<int> order = {s};
        for (size_t k = 0; k < order.size(); k++) {
            int u = order[k];
            for (int e = head[u]; e >= 0; e = nxt[e])
                if (cap[e] > 0 && level[to[e]] < 0) {
                    level[to[e]] = level[u] + 1;
                    order.push_back(to[e]);
                }
        }
        return level[t] >= 0;
    }
    long long push(int u, int t, long long most) {
        if (u == t) return most;
        for (int& e = it[u]; e >= 0; e = nxt[e]) {
            int v = to[e];
            if (cap[e] > 0 && level[v] == level[u] + 1) {
                long long got = push(v, t, std::min(most, cap[e]));
                if (got > 0) {
                    cap[e] -= got;
                    cap[e ^ 1] += got;
                    return got;
                }
            }
        }
        level[u] = -1;
        return 0;
    }
    long long run(int s, int t) {
        long long total = 0;
        while (layers(s, t)) {
            it = head;
            while (long long got = push(s, t, LLONG_MAX)) total += got;
        }
        return total;
    }
};
// pay[i] is the cost of room i + 1; passages holds {u, v, t}. Return the cost or -1.
long long cheapestBlock(int n, const vector<long long>& pay, const vector<array<int, 3>>& passages) {
    vector<vector<pair<int, long long>>> roads(n + 1);
    for (auto& p : passages) {
        roads[p[0]].push_back({p[1], p[2]});
        roads[p[1]].push_back({p[0], p[2]});
    }
    const long long far = 1000000000000000000LL, huge = 1000000000000000LL;
    vector<long long> dist(n + 1, far);
    dist[1] = 0;
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    heap.push({0, 1});
    while (!heap.empty()) {
        auto [d, u] = heap.top();
        heap.pop();
        if (d > dist[u]) continue;
        for (auto [v, t] : roads[u])
            if (d + t < dist[v]) {
                dist[v] = d + t;
                heap.push({d + t, v});
            }
    }
    if (dist[n] == far) return 0;
    {
        map<long long, long long> layer;
        for (int r = 2; r < n; r++)
            for (auto [v, t] : roads[r])
                if (dist[r] + t <= dist[n]) {
                    layer[dist[r]] += pay[r - 1];
                    break;
                }
        long long best = -1;
        for (auto& kv : layer)
            if (best < 0 || kv.second < best) best = kv.second;
        for (auto [v, t] : roads[1])
            if (v == n && t == dist[n]) return -1;
        return best;
    }
    Net net(2 * n + 2);
    for (int r = 1; r <= n; r++) net.add(2 * r, 2 * r + 1, r == 1 || r == n ? huge : pay[r - 1]);
    for (int u = 1; u <= n; u++)
        for (auto [v, t] : roads[u])
            if (dist[u] + t == dist[v]) {
                if (u == 1 && v == n) return -1;
                net.add(2 * u + 1, 2 * v, huge);  // viz: keep
            }
    return net.run(2, 2 * n + 1);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> pay(n);
    for (auto& x : pay) cin >> x;
    vector<array<int, 3>> passages(m);
    for (auto& p : passages) cin >> p[0] >> p[1] >> p[2];
    cout << cheapestBlock(n, pay, passages) << '\n';
    return 0;
}
