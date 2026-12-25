#include <bits/stdc++.h>
using namespace std;

struct Roads {
    vector<int> parent, head, order;
    vector<long long> depth;
    long long apart(int a, int b) const {
        long long total = depth[a] + depth[b];
        while (head[a] != head[b]) {
            if (order[head[a]] > order[head[b]]) a = parent[head[a]];
            else b = parent[head[b]];
        }
        return total - 2 * min(depth[a], depth[b]);
    }
};
// parent[i], length[i] describe the road of village i (i >= 2). days[j] = {s, stops}.
vector<long long> deliveryRoutes(int n, const vector<int>& parent, const vector<int>& length,
                                 const vector<pair<int, vector<int>>>& days) {
    vector<int> sz(n + 1, 1), heavy(n + 1, 0), freeAt(n + 1, 1);
    for (int v = n; v >= 2; v--) {
        int p = parent[v];
        sz[p] += sz[v];
        if (heavy[p] == 0 || sz[v] > sz[heavy[p]]) heavy[p] = v;
    }
    Roads r;
    r.parent = parent;
    r.head.assign(n + 1, 1);
    r.order.assign(n + 1, 0);
    r.depth.assign(n + 1, 0);
    for (int v = 2; v <= n; v++) {
        int p = parent[v];
        r.depth[v] = r.depth[p] + length[v];
        r.head[v] = heavy[p] == v ? r.head[p] : v;
        r.order[v] = freeAt[p];
        freeAt[p] += sz[v];
        freeAt[v] = r.order[v] + 1;
    }
    vector<long long> out;
    for (auto& [s, stops] : days) {
        vector<int> points = stops;
        points.push_back(s);
        sort(points.begin(), points.end(), [&](int a, int b) { return r.order[a] < r.order[b]; });
        long long roundTrip = 0;
        for (size_t i = 0; i < points.size(); i++) {
            roundTrip += r.apart(points[i ? i - 1 : points.size() - 1], points[i]);  // viz: leg
        }
        long long farthest = 0;
        for (int x : stops) farthest = max(farthest, r.apart(s, x));
        out.push_back(roundTrip - farthest);  // viz: day
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), length(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 2; i <= n; i++) cin >> length[i];
    vector<pair<int, vector<int>>> days(q);
    for (auto& [s, stops] : days) {
        int k;
        cin >> s >> k;
        stops.resize(k);
        for (int& x : stops) cin >> x;
    }
    for (long long x : deliveryRoutes(n, parent, length, days)) cout << x << '\n';
    return 0;
}
