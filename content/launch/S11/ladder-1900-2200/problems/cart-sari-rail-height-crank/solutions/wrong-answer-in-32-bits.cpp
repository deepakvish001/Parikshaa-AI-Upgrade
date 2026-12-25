#include <bits/stdc++.h>
using namespace std;

// lane i joins a[i] and b[i], costs len[i] and needs rail height h[i]. Return the least effort or -1.
long long cheapestTrip(int n, const vector<int>& a, const vector<int>& b, const vector<int>& len, const vector<int>& h, int up, int down) {
    if (n == 1) return 0;
    int m = a.size();
    vector<pair<int, int>> spots;
    for (int i = 0; i < m; i++) {
        spots.push_back({a[i], h[i]});
        spots.push_back({b[i], h[i]});
    }
    sort(spots.begin(), spots.end());
    spots.erase(unique(spots.begin(), spots.end()), spots.end());
    int k = spots.size();
    auto ident = [&](int stall, int height) {
        return int(lower_bound(spots.begin(), spots.end(), make_pair(stall, height)) - spots.begin());
    };
    vector<vector<pair<int, long long>>> near(k);
    for (int i = 0; i < m; i++) {
        int p = ident(a[i], h[i]), q = ident(b[i], h[i]);
        near[p].push_back({q, len[i]});
        near[q].push_back({p, len[i]});
    }
    for (int i = 0; i + 1 < k; i++)
        if (spots[i + 1].first == spots[i].first) {
            long long gap = spots[i + 1].second - spots[i].second;
            near[i].push_back({i + 1, gap * up});
            near[i + 1].push_back({i, gap * down});
        }
    vector<long long> dist(k, LLONG_MAX);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    for (int i = 0; i < k; i++)
        if (spots[i].first == 1) {
            dist[i] = 0;
            heap.push({0, i});
        }
    while (!heap.empty()) {
        auto [d, x] = heap.top();
        heap.pop();
        if (d > dist[x]) continue;
        if (spots[x].first == n) return (int)d;  // viz: done
        for (auto [y, cost] : near[x])
            if (d + cost < dist[y]) {
                dist[y] = d + cost;  // viz: relax
                heap.push({dist[y], y});
            }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, up, down;
    cin >> n >> m >> up >> down;
    vector<int> a(m), b(m), len(m), h(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i] >> len[i] >> h[i];
    cout << cheapestTrip(n, a, b, len, h, up, down) << '\n';
    return 0;
}
