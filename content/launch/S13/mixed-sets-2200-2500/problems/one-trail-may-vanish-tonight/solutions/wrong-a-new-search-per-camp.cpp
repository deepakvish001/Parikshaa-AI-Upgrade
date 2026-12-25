#include <bits/stdc++.h>
using namespace std;

// trails[i] = {u, v, w}. Return the safe time from camp 1 to camp n, or -1.
long long safeTime(int n, int m, const vector<array<int, 3>>& trails) {
    const long long FAR = 1LL << 60;
    vector<vector<int>> beside(n + 1);
    for (int i = 0; i < m; i++) {
        beside[trails[i][0]].push_back(i);
        beside[trails[i][1]].push_back(i);
    }
    vector<long long> dist(n + 1, FAR), detour(n + 1, FAR), safe(n + 1, FAR);
    vector<int> parent(n + 1, 0), tree(n + 1, -1), top(n + 1);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> heap;
    dist[n] = 0;
    heap.push({0, n});
    while (!heap.empty()) {
        auto [d, v] = heap.top();
        heap.pop();
        if (d > dist[v]) continue;
        for (int i : beside[v]) {
            int u = trails[i][0] ^ trails[i][1] ^ v;
            if (d + trails[i][2] < dist[u]) {
                dist[u] = d + trails[i][2];
                parent[u] = v;
                tree[u] = i;
                heap.push({dist[u], u});
            }
        }
    }
    vector<array<long long, 3>> others;
    for (int i = 0; i < m; i++) {
        auto [u, v, w] = trails[i];
        if (dist[u] < FAR && tree[u] != i && tree[v] != i) others.push_back({dist[u] + dist[v] + w, u, v});
    }
    sort(others.begin(), others.end());
    iota(top.begin(), top.end(), 0);  // leads to the nearest camp above that has no detour yet
    auto climb = [&](int x) {
        while (top[x] != x) x = top[x] = top[top[x]];
        return x;
    };
    detour[n] = 0;
    for (auto& [ring, a, b] : others) {
        int u = climb(a), v = climb(b);
        while (u != v) {
            if (dist[u] < dist[v]) swap(u, v);
            detour[u] = ring - dist[u];  // viz: detour
            top[u] = parent[u];
            u = climb(u);
        }
    }
    for (int x = 1; x < n; x++) {
        vector<long long> far_off(n + 1, FAR);
        far_off[n] = 0;
        heap.push({0, n});
        while (!heap.empty()) {
            auto [d, v] = heap.top();
            heap.pop();
            if (d > far_off[v]) continue;
            for (int i : beside[v]) {
                int u = trails[i][0] ^ trails[i][1] ^ v;
                if (i != tree[x] && d + trails[i][2] < far_off[u]) far_off[u] = d + trails[i][2], heap.push({far_off[u], u});
            }
        }
        detour[x] = far_off[x];
    }
    vector<bool> done(n + 1, false);
    safe[n] = 0;
    heap.push({0, n});
    while (!heap.empty()) {
        auto [d, v] = heap.top();
        heap.pop();
        if (done[v]) continue;
        done[v] = true;
        if (v == 1) return d;
        for (int i : beside[v]) {
            int u = trails[i][0] ^ trails[i][1] ^ v;
            long long worst = max(d + trails[i][2], detour[u]);
            if (worst < safe[u]) {
                safe[u] = worst;
                heap.push({worst, u});
            }
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> trails(m);
    for (auto& [u, v, w] : trails) cin >> u >> v >> w;
    cout << safeTime(n, m, trails) << '\n';
    return 0;
}
