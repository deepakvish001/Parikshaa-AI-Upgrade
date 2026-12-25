#include <bits/stdc++.h>
using namespace std;

struct Road {
    int u, v, c;
};
struct Trip {
    int x, y;
    long long w;
};

// a and b are 1-based. Return the trips in order.
vector<Trip> cheapestTrips(int n, const vector<int>& a, const vector<int>& b, const vector<Road>& roads) {
    vector<vector<pair<int, int>>> adj(n + 1), unused;
    for (auto& r : roads) {
        adj[r.u].push_back({r.v, r.c});
        adj[r.v].push_back({r.u, r.c});
    }
    vector<long long> extra(n + 1, 0);
    vector<int> waits(n + 1, 0), deg(n + 1, 0), leaves;
    vector<vector<pair<int, long long>>> out(n + 1);
    auto send = [&](int x, int y, long long w) {
        if (w < 0) swap(x, y), w = -w;
        if (w == 0) return;
        out[x].push_back({y, w});
        waits[y]++;
    };
    for (int v = 1; v <= n; v++) {
        extra[v] = a[v] - b[v];
        deg[v] = (int)adj[v].size();
        if (deg[v] == 1) leaves.push_back(v);
    }
    for (size_t i = 0; i < leaves.size(); i++) {
        int v = leaves[i];
        deg[v] = 0;
        for (auto& e : adj[v]) {
            int u = e.first;
            if (!deg[u]) continue;
            send(v, u, extra[v]);
            extra[u] += extra[v];  // viz: peel
            if (--deg[u] == 1) leaves.push_back(u);
        }
    }
    int start = 1;
    while (!deg[start]) start++;
    vector<int> ring;
    vector<long long> flow;
    map<long long, long long> saved;
    int v = start, before = 0;
    long long total = 0;
    do {
        int to = 0, fee = 0;
        for (auto& e : adj[v])
            if (deg[e.first] && e.first != before) {
                to = e.first;
                fee = e.second;
                break;
            }
        total += extra[v];
        ring.push_back(v);
        flow.push_back(total);
        saved[total] = max(saved[total], (long long)fee);  // viz: ring
        before = v;
        v = to;
    } while (v != start);
    long long shift = 0, most = 0;
    for (auto& s : saved)
        if (s.second > most) {
            most = s.second;
            shift = s.first;
        }
    for (size_t i = 0; i < ring.size(); i++) send(ring[i], ring[(i + 1) % ring.size()], flow[i] - shift);
    vector<Trip> trips;
    vector<int> ready;
    for (int x = 1; x <= n; x++)
        if (!waits[x]) ready.push_back(x);
    for (size_t i = 0; i < ready.size(); i++) {
        int x = ready[i];
        for (auto& t : out[x]) {
            trips.push_back({x, t.first, t.second});
            if (--waits[t.first] == 0) ready.push_back(t.first);
        }
    }
    return trips;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n + 1), b(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i];
    for (int i = 1; i <= n; i++) cin >> b[i];
    vector<Road> roads(n);
    for (auto& r : roads) cin >> r.u >> r.v >> r.c;
    auto trips = cheapestTrips(n, a, b, roads);
    cout << trips.size() << '\n';
    for (auto& t : trips) cout << t.x << ' ' << t.y << ' ' << t.w << '\n';
    return 0;
}
