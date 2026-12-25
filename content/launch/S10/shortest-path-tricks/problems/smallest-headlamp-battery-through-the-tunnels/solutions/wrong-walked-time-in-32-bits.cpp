#include <bits/stdc++.h>
using namespace std;

// rooms lists the charging junctions, tunnels holds {u, v, len}. Return the smallest B, or -1.
long long smallestBattery(int n, const vector<int>& rooms, const vector<array<int, 3>>& tunnels, long long limit) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (auto& t : tunnels) {
        near[t[0]].push_back({t[1], t[2]});
        near[t[1]].push_back({t[0], t[2]});
    }
    vector<int> stops = {1};
    vector<char> used(n + 1, 0);
    used[1] = 1;
    auto add = [&](int x) {
        if (!used[x]) {
            used[x] = 1;
            stops.push_back(x);
        }
    };
    add(n);
    for (int r : rooms) add(r);
    int count = stops.size(), goal = n == 1 ? 0 : 1;
    vector<vector<long long>> rows;
    vector<long long> values;
    for (int start : stops) {
        vector<long long> dist(n + 1, limit + 1);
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
        vector<long long> row;
        for (int t : stops) {
            row.push_back(dist[t]);
            if (dist[t] <= limit) values.push_back(dist[t]);
        }
        rows.push_back(row);  // viz: row
    }
    auto reaches = [&](long long battery) {
        vector<long long> best(count, limit + 1);
        vector<char> done(count, 0);
        best[0] = 0;
        for (;;) {
            int x = -1;
            for (int i = 0; i < count; i++)
                if (!done[i] && (x < 0 || best[i] < best[x])) x = i;
            if (x < 0 || best[x] > limit) return false;
            if (x == goal) return true;
            done[x] = 1;
            for (int y = 0; y < count; y++) {
                long long step = rows[x][y];
                if (!done[y] && step <= battery && (int)(best[x] + step) < best[y]) best[y] = (int)(best[x] + step);
            }
        }
    };
    sort(values.begin(), values.end());
    if (!reaches(values.back())) return -1;
    int lo = 0, hi = (int)values.size() - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (reaches(values[mid])) hi = mid;  // viz: try
        else lo = mid + 1;
    }
    return values[lo];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    long long limit;
    cin >> n >> m >> limit >> k;
    vector<int> rooms(k);
    for (int& r : rooms) cin >> r;
    vector<array<int, 3>> tunnels(m);
    for (auto& t : tunnels) cin >> t[0] >> t[1] >> t[2];
    cout << smallestBattery(n, rooms, tunnels, limit) << '\n';
    return 0;
}
