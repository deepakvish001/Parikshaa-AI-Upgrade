#include <bits/stdc++.h>
using namespace std;

struct Road { int a, b; long long t; };
const long long FAR = 1000000000000000000LL;
static vector<long long> times(int source, const vector<vector<pair<int, long long>>>& graph) {
    vector<long long> dist(graph.size(), FAR);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    dist[source] = 0;
    heap.push({0, source});
    while (!heap.empty()) {
        auto [d, u] = heap.top();
        heap.pop();
        if (d > dist[u]) continue;
        for (auto& [v, t] : graph[u])
            if (d + t < dist[v]) {
                dist[v] = d + t;
                heap.push({dist[v], v});
            }
    }
    return dist;
}
// Return {time, offer number}.
pair<long long, int> bestShortcut(int n, const vector<Road>& roads, const vector<Road>& offers) {
    vector<vector<pair<int, long long>>> graph(n + 1);
    for (auto& r : roads) {
        graph[r.a].push_back({r.b, r.t});
        graph[r.b].push_back({r.a, r.t});
    }
    vector<long long> start = times(1, graph), stop = times(n, graph);
    long long best = start[n];
    int pick = 0;
    for (int i = 0; i < (int)offers.size(); i++) {
        const Road& o = offers[i];
        long long t = std::min(start[o.a] + o.t + stop[o.b], start[o.b] + o.t + stop[o.a]);  // viz: offer
        if (t < best) {
            best = t;
            pick = i + 1;
        }
    }
    return {best >= FAR ? -1 : best, pick};
}

int main() {
    int n, m, k;
    cin >> n >> m >> k;
    vector<Road> roads(m), offers(k);
    for (auto& r : roads) cin >> r.a >> r.b >> r.t;
    for (auto& r : offers) cin >> r.a >> r.b >> r.t;
    auto [t, p] = bestShortcut(n, roads, offers);
    cout << t << ' ' << p << '\n';
    return 0;
}
