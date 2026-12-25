#include <bits/stdc++.h>
using namespace std;

// roads holds {u, v, w}. Return one value for each post, in order.
vector<long long> nearestPost(int n, const vector<int>& posts, const vector<array<int, 3>>& roads) {
    vector<vector<pair<int, int>>> adj(n + 1);
    for (auto& r : roads) {
        adj[r[0]].push_back({r[1], r[2]});
        adj[r[1]].push_back({r[0], r[2]});
    }
    vector<long long> far(n + 1, LLONG_MAX);
    vector<int> owner(n + 1, -1);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    for (int i = 0; i < (int)posts.size(); i++) {
        far[posts[i]] = 0;
        owner[posts[i]] = i;
        heap.push({0, posts[i]});
    }
    while (!heap.empty()) {
        auto [d, u] = heap.top();
        heap.pop();
        if (d != far[u]) continue;
        for (auto& [v, w] : adj[u])
            if (d + w < far[v]) {
                far[v] = d + w;
                owner[v] = owner[u];
                heap.push({d + w, v});
            }
    }
    vector<long long> best(posts.size(), LLONG_MAX);
    for (auto& r : roads) {
        int a = owner[r[0]], b = owner[r[1]];
        if (a != b && a >= 0 && b >= 0) {
            long long through = far[r[0]] + r[2] + far[r[1]];
            best[a] = min(best[a], through);  // viz: join
            best[b] = min(best[b], through);
        }
    }
    for (auto& x : best)
        if (x == LLONG_MAX) x = -1;
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> posts(k);
    for (int& p : posts) cin >> p;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    vector<long long> answer = nearestPost(n, posts, roads);
    for (int i = 0; i < k; i++) cout << answer[i] << (i + 1 < k ? ' ' : '\n');
    return 0;
}
