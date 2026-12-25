#include <bits/stdc++.h>
using namespace std;

struct Arc {
    int to, room;
    long long price;
};

// rules[j] = {l, r, lo, hi}. Set best and return true, or return false when there is no plan.
bool bestPlan(const vector<int>& u, const vector<int>& g, const vector<array<int, 4>>& rules, long long& best) {
    int n = u.size(), source = n + 1, sink = n + 2, size = n + 3;
    vector<vector<int>> head(size);
    vector<Arc> arcs;
    auto arc = [&](int a, int b, int room, long long price) {
        head[a].push_back(arcs.size());
        arcs.push_back({b, room, price});
        head[b].push_back(arcs.size());
        arcs.push_back({a, 0, -price});
    };
    const int BIG = 1000000000;
    for (int t = 1; t <= n; t++) {
        arc(t - 1, t, BIG, u[t - 1]);
        arc(t, t - 1, BIG, 0);
    }
    for (auto& q : rules) {
        arc(q[0] - 1, q[1], BIG, q[3]);
        arc(q[1], q[0] - 1, BIG, -q[2]);
    }
    for (int v = 0; v <= n; v++) {
        int b = (v ? g[v - 1] : 0) - (v < n ? g[v] : 0);
        if (b > 0) arc(v, sink, b, 0);
        else if (b < 0) arc(source, v, -b, 0);
    }
    vector<long long> pi(size, 0);
    bool changed = true;
    for (int round = 0; round <= size && changed; round++) {
        changed = false;
        for (int a = 0; a < size; a++)
            for (int e : head[a])
                if (arcs[e].room && pi[a] + arcs[e].price < pi[arcs[e].to]) {
                    pi[arcs[e].to] = pi[a] + arcs[e].price;
                    changed = true;
                }
    }
    if (changed) return false;
    long long total = 0;
    const long long FAR = 1000000000000000000LL;
    while (true) {
        vector<long long> dist(size, FAR);
        vector<int> come(size, -1);
        priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
        dist[source] = 0;
        heap.push({0, source});
        while (!heap.empty()) {
            auto [d, a] = heap.top();
            heap.pop();
            if (d > dist[a]) continue;
            for (int e : head[a]) {
                if (!arcs[e].room) continue;
                int b = arcs[e].to;
                long long nd = d + pi[a] + arcs[e].price - pi[b];
                if (nd < dist[b]) {
                    dist[b] = nd;
                    come[b] = e;
                    heap.push({nd, b});
                }
            }
        }
        if (dist[sink] == FAR) break;
        for (int v = 0; v < size; v++)
            if (dist[v] < FAR) pi[v] += dist[v];
        int add = BIG;
        for (int v = sink; v != source; v = arcs[come[v] ^ 1].to) add = min(add, arcs[come[v]].room);
        for (int v = sink; v != source; v = arcs[come[v] ^ 1].to) {
            arcs[come[v]].room -= add;
            arcs[come[v] ^ 1].room += add;
        }
        total += add * pi[sink];  // viz: push
    }
    best = (int)total;
    return true;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> u(n), g(n);
    for (int& x : u) cin >> x;
    for (int& x : g) cin >> x;
    vector<array<int, 4>> rules(m);
    for (auto& q : rules)
        for (int& x : q) cin >> x;
    long long best = 0;
    if (bestPlan(u, g, rules, best)) cout << best << '\n';
    else cout << "NO\n";
    return 0;
}
