#include <bits/stdc++.h>
using namespace std;

struct Arc { int to, cap; long long cost; };
static long long cheapest(int size, vector<Arc>& arcs, const vector<vector<int>>& graph, int source, int sink, int need) {
    long long total = 0;
    for (int unit = 0; unit < need; unit++) {
        vector<long long> far(size, LLONG_MAX);
        vector<int> via(size, -1), queue = {source};
        vector<char> waiting(size, 0);
        far[source] = 0;
        for (size_t k = 0; k < queue.size(); k++) {
            int x = queue[k];
            waiting[x] = 0;
            for (int e : graph[x]) {
                const Arc& a = arcs[e];
                if (a.cap && far[x] + a.cost < far[a.to]) {
                    far[a.to] = far[x] + a.cost;
                    via[a.to] = e;
                    if (!waiting[a.to]) { waiting[a.to] = 1; queue.push_back(a.to); }
                }
            }
        }
        total += far[sink];
        for (int y = sink; y != source; y = arcs[via[y] ^ 1].to) {
            arcs[via[y]].cap--;
            arcs[via[y] ^ 1].cap++;
        }
    }
    return total;
}

// w[0] is island 1. routes holds {u, v, c}. Return the smallest total.
long long leastBill(int n, const vector<long long>& w, const vector<array<int, 3>>& routes) {
    int m = routes.size(), source = 0, sink = n + 1;
    vector<int> out(n + 1), into(n + 1);
    vector<Arc> arcs;
    vector<vector<int>> graph(n + 2);
    auto join = [&](int u, int v, int cap, long long cost) {
        graph[u].push_back(arcs.size());
        arcs.push_back({v, cap, cost});
        graph[v].push_back(arcs.size());
        arcs.push_back({u, 0, -cost});
    };
    for (auto& r : routes) {
        out[r[0]]++;
        into[r[1]]++;
        join(r[0], r[1], 1, r[2]);
    }
    const long long shift = 10000000;
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        long long lean = out[i] - into[i];
        auto pay = [&](int given) {
            long long after = lean - 2 * (given - into[i]);
            return w[i - 1] * after * after;
        };
        total += pay(0);
        for (int t = 1; t <= out[i] + into[i]; t++)
            join(source, i, 1, pay(t) - pay(t - 1) + shift);  // viz: step
        if (into[i]) join(i, sink, into[i], 0);
    }
    return total + cheapest(n + 2, arcs, graph, source, sink, m) - shift * m;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    vector<array<int, 3>> routes(m);
    for (auto& r : routes) cin >> r[0] >> r[1] >> r[2];
    cout << leastBill(n, w, routes) << '\n';
    return 0;
}
