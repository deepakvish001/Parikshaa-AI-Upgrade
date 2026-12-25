#include <bits/stdc++.h>
using namespace std;

struct Bridge {
    int u, v;
    long long w, a, b;
};

long long earliestArrival(int n, const vector<Bridge>& bridges) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (int i = 0; i < (int)bridges.size(); i++) {
        const Bridge& e = bridges[i];
        if (e.w > e.a) continue;
        near[e.u].push_back({e.v, i});
        near[e.v].push_back({e.u, i});
    }
    vector<long long> best(n + 1, -1);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    heap.push({0, 1});
    while (!heap.empty()) {
        auto [t, u] = heap.top();
        heap.pop();
        if (best[u] >= 0) continue;
        best[u] = t;  // viz: settle
        for (auto [v, i] : near[u]) {
            if (best[v] >= 0) continue;
            const Bridge& e = bridges[i];
            long long r = t % (e.a + e.b);
            long long start = r + e.w <= e.a ? t : t - r + e.a + e.b;
            heap.push({start + e.w, v});  // viz: offer
        }
    }
    return best[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<Bridge> bridges(m);
    for (auto& e : bridges) cin >> e.u >> e.v >> e.w >> e.a >> e.b;
    cout << earliestArrival(n, bridges) << '\n';
    return 0;
}
