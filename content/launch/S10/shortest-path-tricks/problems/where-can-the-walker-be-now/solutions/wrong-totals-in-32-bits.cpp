#include <bits/stdc++.h>
using namespace std;

static vector<long long> distancesFrom(int start, const vector<vector<pair<int, int>>>& near) {
    vector<long long> dist(near.size(), (long long)1e18);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    dist[start] = 0;
    heap.push({0, start});
    while (!heap.empty()) {
        auto [d, x] = heap.top();
        heap.pop();
        if (d > dist[x]) continue;
        for (auto& [y, w] : near[x]) {
            if (d + w < dist[y]) {
                dist[y] = d + w;
                heap.push({dist[y], y});
            }
        }
    }
    return dist;
}

// tracks holds {u, v, w}. Return one count for every value of asked.
vector<int> placesAfter(int n, const vector<array<int, 3>>& tracks, const vector<long long>& asked) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (auto& t : tracks) {
        near[t[0]].push_back({t[1], t[2]});
        near[t[1]].push_back({t[0], t[2]});
    }
    vector<long long> first = distancesFrom(1, near), last = distancesFrom(n, near);
    long long total = first[n];
    vector<int> out(asked.size(), 0);
    if (total >= (long long)1e18) return out;
    vector<long long> starts, ends, at;
    for (auto& t : tracks) {
        for (int side = 0; side < 2; side++) {
            int a = t[side], b = t[1 - side];
            if (first[a] + t[2] + last[b] == total) {
                starts.push_back(first[a]);  // viz: keep
                ends.push_back((int)(first[a] + t[2]));
            }
        }
    }
    for (int v = 1; v <= n; v++)
        if (first[v] + last[v] == total) at.push_back(first[v]);
    sort(starts.begin(), starts.end());
    sort(ends.begin(), ends.end());
    sort(at.begin(), at.end());
    for (size_t i = 0; i < asked.size(); i++) {
        long long x = asked[i];
        int inside = (int)(lower_bound(starts.begin(), starts.end(), x) - starts.begin()) - (int)(upper_bound(ends.begin(), ends.end(), x) - ends.begin());
        out[i] = inside + (int)(upper_bound(at.begin(), at.end(), x) - lower_bound(at.begin(), at.end(), x));  // viz: ask
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<array<int, 3>> tracks(m);
    for (auto& t : tracks) cin >> t[0] >> t[1] >> t[2];
    vector<long long> asked(q);
    for (auto& x : asked) cin >> x;
    vector<int> out = placesAfter(n, tracks, asked);
    for (int i = 0; i < q; i++) cout << out[i] << (i + 1 < q ? ' ' : '\n');
    return 0;
}
