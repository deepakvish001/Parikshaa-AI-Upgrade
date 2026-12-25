#include <bits/stdc++.h>
using namespace std;

struct Lane {
    int x, y, w, p, c;
};

// Return the earliest arrival at n or -1.
long long fastestWalk(int n, const vector<Lane>& lanes) {
    vector<vector<array<int, 4>>> near(n + 1);
    for (const Lane& l : lanes) {
        near[l.x].push_back({l.y, l.w, l.p, l.c});
        near[l.y].push_back({l.x, l.w, l.p, l.c});
    }
    vector<long long> best(n + 1, -1);
    best[1] = 0;
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> heap;
    heap.push({0, 1});
    while (!heap.empty()) {
        auto [t, at] = heap.top();
        heap.pop();  // viz: pop
        if (at == n) return (int)t;
        if (t > best[at]) continue;
        for (auto [to, w, p, c] : near[at]) {
            long long r = t % (p + c);
            long long arrive = (r < p ? t : t + p + c - r) + w;
            if (best[to] < 0 || arrive < best[to]) {
                best[to] = arrive;
                heap.push({arrive, to});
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
    vector<Lane> lanes(m);
    for (Lane& l : lanes) cin >> l.x >> l.y >> l.w >> l.p >> l.c;
    cout << fastestWalk(n, lanes) << '\n';
    return 0;
}
