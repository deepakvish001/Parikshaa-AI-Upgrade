#include <bits/stdc++.h>
using namespace std;

// cables: {u, v, w, g}. Return the smallest total units from box 1 to box n, or -1.
long long cheapestCall(int n, const vector<array<int, 4>>& cables) {
    if (n == 1) return 0;
    {
        vector<vector<array<int, 3>>> adj(n + 1);
        for (auto& c : cables) {
            adj[c[0]].push_back({c[1], c[2], c[3]});
            adj[c[1]].push_back({c[0], c[2], c[3]});
        }
        typedef pair<long long, pair<int, int>> S;
        priority_queue<S, vector<S>, greater<S>> q;
        map<pair<int, int>, bool> seen;
        q.push({0, {1, 0}});
        while (!q.empty()) {
            auto [d, state] = q.top();
            q.pop();
            auto [u, level] = state;
            if (seen[state]) continue;
            seen[state] = true;
            if (u == n) return d;
            for (auto& e : adj[u]) {
                long long total = d + max(0, e[2] - level) + e[1];
                q.push({total, {e[0], e[2]}});
            }
            if (q.size() > 3000000) {
                vector<S> keep;
                while (!q.empty()) {
                    if (!seen[q.top().second]) keep.push_back(q.top());
                    if (keep.size() > 200000) break;
                    q.pop();
                }
                q = priority_queue<S, vector<S>, greater<S>>(keep.begin(), keep.end());
            }
        }
        return -1;
    }
    vector<long long> keys;
    for (auto& c : cables) {
        keys.push_back(((long long)c[0] << 30) + c[3]);
        keys.push_back(((long long)c[1] << 30) + c[3]);
    }
    sort(keys.begin(), keys.end());
    keys.erase(unique(keys.begin(), keys.end()), keys.end());
    int k = keys.size();
    auto at = [&](int box, int g) { return (int)(lower_bound(keys.begin(), keys.end(), ((long long)box << 30) + g) - keys.begin()); };
    vector<vector<pair<int, long long>>> near(k);
    for (auto& c : cables) {
        int a = at(c[0], c[3]), b = at(c[1], c[3]);
        near[a].push_back({b, c[2]});
        near[b].push_back({a, c[2]});
    }
    for (int i = 0; i + 1 < k; i++)
        if (keys[i] >> 30 == keys[i + 1] >> 30) {
            near[i].push_back({i + 1, keys[i + 1] - keys[i]});
            near[i + 1].push_back({i, 0});
        }
    if (k == 0 || keys[0] >> 30 != 1) return -1;
    vector<long long> dist(k, -1);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    heap.push({keys[0] - (1LL << 30), 0});
    while (!heap.empty()) {
        auto [d, s] = heap.top();
        heap.pop();
        if (dist[s] >= 0) continue;
        dist[s] = d;  // viz: pop
        if (keys[s] >> 30 == n) return d;
        for (auto [t, cost] : near[s])
            if (dist[t] < 0) heap.push({d + cost, t});
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 4>> cables(m);
    for (auto& c : cables) cin >> c[0] >> c[1] >> c[2] >> c[3];
    cout << cheapestCall(n, cables) << '\n';
    return 0;
}
