#include <bits/stdc++.h>
using namespace std;

struct Edge {
    int to, cap;
    long long price;
};
vector<Edge> edges;
vector<vector<int>> graph;

void addEdge(int a, int b, int c, long long p) {
    graph[a].push_back(edges.size());
    edges.push_back({b, c, p});
    graph[b].push_back(edges.size());
    edges.push_back({a, 0, -p});
}

// offers holds {u, v, w} with laboratories counted from 1. Return the largest profit.
long long bestSwaps(const vector<long long>& h, const vector<array<int, 3>>& offers) {
    int n = h.size();
    int source = 2 * n, sink = 2 * n + 1;  // j receives at node j and sends at node n + j
    graph.assign(2 * n + 2, {});
    vector<int> sent(n, 0), received(n, 0), extra(n, 0), missing(n, 0);
    long long profit = 0;
    int left = 0;
    for (auto [u, v, w] : offers) {
        u--;
        v--;
        sent[u]++;
        received[v]++;
        if (w > 0) {  // accepted: the edge can only be undone, for w
            profit += w;
            extra[v]++;
            missing[u]++;
            left++;
            addEdge(v, n + u, 1, w);
        } else {
            addEdge(n + u, v, 1, -w);
        }
    }
    for (int j = 0; j < n; j++) {
        for (int x = 1; x <= min(sent[j], received[j]); x++) addEdge(j, n + j, 1, h[j] * (2 * x - 1));
        if (extra[j]) addEdge(source, j, extra[j], 0);
        if (missing[j]) addEdge(n + j, sink, missing[j], 0);
    }
    const long long INF = 1e18;
    vector<long long> height(2 * n + 2, 0);
    while (left > 0) {
        vector<long long> dist(2 * n + 2, INF);
        vector<int> came(2 * n + 2, -1);
        priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
        dist[source] = 0;
        heap.push({0, source});
        while (!heap.empty()) {
            auto [d, a] = heap.top();
            heap.pop();
            if (d > dist[a]) continue;
            for (int e : graph[a]) {
                if (!edges[e].cap) continue;
                int b = edges[e].to;
                long long nd = d + edges[e].price + height[a] - height[b];
                if (nd < dist[b]) {
                    dist[b] = nd;
                    came[b] = e;
                    heap.push({nd, b});
                }
            }
        }
        if (dist[sink] == INF) break;
        for (int a = 0; a < 2 * n + 2; a++)
            if (dist[a] < INF) height[a] += dist[a];
        for (int a = sink; a != source; a = edges[came[a] ^ 1].to) {
            edges[came[a]].cap--;
            edges[came[a] ^ 1].cap++;
        }
        left--;
        profit -= height[sink];  // viz: repair
    }
    return profit;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    vector<array<int, 3>> offers(m);
    for (auto& o : offers) cin >> o[0] >> o[1] >> o[2];
    cout << bestSwaps(h, offers) << '\n';
    return 0;
}
