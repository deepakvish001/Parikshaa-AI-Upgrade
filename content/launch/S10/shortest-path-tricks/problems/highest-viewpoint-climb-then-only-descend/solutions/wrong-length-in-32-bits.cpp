#include <bits/stdc++.h>
using namespace std;

static vector<long long> climb(int start, const vector<int>& height, const vector<vector<pair<int, int>>>& near) {
    vector<long long> dist(near.size(), (long long)1e18);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    dist[start] = 0;
    heap.push({0, start});
    while (!heap.empty()) {
        auto [d, x] = heap.top();
        heap.pop();
        if (d > dist[x]) continue;
        for (auto& [y, w] : near[x]) {
            if (height[y] >= height[x] && d + w < dist[y]) {
                dist[y] = d + w;  // viz: climb
                heap.push({dist[y], y});
            }
        }
    }
    return dist;
}

// height[1..n], paths holds {u, v, len}. Return {summit height, length} or {-1, -1}.
pair<long long, long long> bestView(int n, const vector<int>& height, const vector<array<int, 3>>& paths, long long limit) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (auto& p : paths) {
        near[p[0]].push_back({p[1], p[2]});
        near[p[1]].push_back({p[0], p[2]});
    }
    vector<long long> first = climb(1, height, near), second = climb(n, height, near);
    long long high = -1, length = -1;
    for (int x = 1; x <= n; x++) {
        long long total = (int)(first[x] + second[x]);
        if (total <= limit && (height[x] > high || (height[x] == high && total < length))) {
            high = height[x];
            length = total;
        }
    }
    return {high, length};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long limit;
    cin >> n >> m >> limit;
    vector<int> height(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> height[i];
    vector<array<int, 3>> paths(m);
    for (auto& p : paths) cin >> p[0] >> p[1] >> p[2];
    auto [high, length] = bestView(n, height, paths, limit);
    if (high < 0) cout << -1 << '\n';
    else cout << high << ' ' << length << '\n';
    return 0;
}
