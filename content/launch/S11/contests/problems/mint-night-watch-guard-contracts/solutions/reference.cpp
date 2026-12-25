#include <bits/stdc++.h>
using namespace std;

struct Edge {
    int to, cap;
    long long cost;
    int rev;
};

static void link(vector<vector<Edge>>& g, int u, int v, int cap, long long cost) {
    g[u].push_back({v, cap, cost, (int)g[v].size()});
    g[v].push_back({u, 0, -cost, (int)g[u].size() - 1});
}

// offers[i] = {l, r, c}. Return the smallest total fee, or -1 when the rules cannot be kept.
long long cheapestWatch(int t, const vector<int>& lo, const vector<int>& hi, const vector<array<int, 3>>& offers) {
    int source = t + 1, sink = t + 2, nodes = t + 3;
    vector<vector<Edge>> g(nodes);
    int need = 0, before = 0;
    for (int night = 0; night <= t; night++) {
        int now = night < t ? hi[night] : 0;
        int change = now - before;
        before = now;
        if (change > 0) link(g, source, night, change, 0), need += change;
        else if (change < 0) link(g, night, sink, -change, 0);
        if (night < t) link(g, night, night + 1, hi[night] - lo[night], 0);
    }
    for (auto& o : offers) link(g, o[0] - 1, o[1], 1, o[2]);
    const long long inf = 1LL << 60;
    vector<long long> pot(nodes, 0), dist(nodes);
    vector<Edge*> came(nodes);
    long long total = 0;
    while (need > 0) {
        dist.assign(nodes, inf);
        dist[source] = 0;
        priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
        heap.push({0, source});
        while (!heap.empty()) {
            auto [d, u] = heap.top();
            heap.pop();
            if (d > dist[u]) continue;
            for (Edge& e : g[u]) {
                if (!e.cap) continue;
                long long nd = d + pot[u] + e.cost - pot[e.to];
                if (nd < dist[e.to]) {  // viz: take
                    dist[e.to] = nd;
                    came[e.to] = &e;
                    heap.push({nd, e.to});
                }
            }
        }
        if (dist[sink] >= inf) return -1;
        for (int u = 0; u < nodes; u++)
            if (dist[u] < inf) pot[u] += dist[u];
        int push = need;
        for (int v = sink; v != source; v = g[came[v]->to][came[v]->rev].to) push = push < came[v]->cap ? push : came[v]->cap;
        for (int v = sink; v != source;) {
            Edge* e = came[v];
            Edge& back = g[e->to][e->rev];
            e->cap -= push;
            back.cap += push;
            v = back.to;
        }
        need -= push;
        total += push * (pot[sink] - pot[source]);
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t, n;
    cin >> t >> n;
    vector<int> lo(t), hi(t);
    for (int& x : lo) cin >> x;
    for (int& x : hi) cin >> x;
    vector<array<int, 3>> offers(n);
    for (auto& o : offers) cin >> o[0] >> o[1] >> o[2];
    cout << cheapestWatch(t, lo, hi, offers) << '\n';
    return 0;
}
