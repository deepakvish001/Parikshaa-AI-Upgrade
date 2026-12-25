#include <bits/stdc++.h>
using namespace std;

// paths holds {u, v, w}. Return the fewest minutes, or -1.
long long quickestTrip(int n, int temple, const vector<array<int, 3>>& paths) {
    vector<vector<array<int, 3>>> near(n + 1);
    for (int i = 0; i < (int)paths.size(); i++) {
        near[paths[i][0]].push_back({paths[i][1], paths[i][2], i});
        near[paths[i][1]].push_back({paths[i][0], paths[i][2], i});
    }
    vector<int> first(2 * n + 2, -2), done(2 * n + 2, 0);
    priority_queue<tuple<long long, int, int>, vector<tuple<long long, int, int>>, greater<tuple<long long, int, int>>> heap;
    heap.push({0, 2 * 1 + (temple == 1), -1});
    while (!heap.empty()) {
        auto [d, key, came] = heap.top();
        heap.pop();
        int at = key / 2, has = key % 2;
        if (done[key]) continue;
        auto step = [&](int to, int w, int i) {
            int nxt = 2 * to + (has || to == temple);
            if (!done[nxt]) heap.push({d + w, nxt, i});
        };
        if (first[key] == -2) {
            if (at == n && has) return (int)d;
            first[key] = came;  // viz: take
            for (auto& e : near[at])
                if (e[2] != came) step(e[0], e[1], e[2]);
        } else {
            if (first[key] == came) continue;
            done[key] = 1;
            int skipped = first[key];
            if (skipped >= 0) step(paths[skipped][0] + paths[skipped][1] - at, paths[skipped][2], skipped);
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, p;
    cin >> n >> m >> p;
    vector<array<int, 3>> paths(m);
    for (auto& e : paths) cin >> e[0] >> e[1] >> e[2];
    cout << quickestTrip(n, p, paths) << '\n';
    return 0;
}
