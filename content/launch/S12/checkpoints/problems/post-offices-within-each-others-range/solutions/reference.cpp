#include <bits/stdc++.h>
using namespace std;

typedef pair<int, long long> Spot;

void countGroup(const vector<Spot>& group, int sign, const vector<long long>& reach, vector<int>& partners) {
    vector<pair<long long, long long>> points;
    vector<pair<long long, Spot>> asks;
    vector<long long> values;
    for (const Spot& s : group) {
        long long room = reach[s.first] - s.second;
        if (room < 0) continue;
        points.push_back({s.second, room});
        asks.push_back({room, s});
        values.push_back(room);
    }
    sort(points.begin(), points.end());
    sort(asks.begin(), asks.end());
    sort(values.begin(), values.end());
    int m = values.size();
    vector<int> fen(m + 1, 0);
    int added = 0;
    for (const auto& ask : asks) {
        while (added < m && points[added].first <= ask.first) {
            int at = lower_bound(values.begin(), values.end(), points[added].second) - values.begin() + 1;
            for (; at <= m; at += at & -at) fen[at]++;
            added++;
        }
        int below = lower_bound(values.begin(), values.end(), (long long)ask.second.second) - values.begin();
        int smaller = 0;
        for (; below > 0; below -= below & -below) smaller += fen[below];
        partners[ask.second.first] += sign * (added - smaller);
    }
}

// r[i] is the range of office i + 1; edges holds {u, v, w}. Return n counts.
vector<int> mailPartners(int n, const vector<long long>& r, const vector<array<int, 3>>& edges) {
    vector<long long> reach(n + 1, 0);
    for (int i = 0; i < n; i++) reach[i + 1] = r[i];
    vector<vector<pair<int, int>>> road(n + 1);
    for (const auto& e : edges) {
        road[e[0]].push_back({e[1], e[2]});
        road[e[1]].push_back({e[0], e[2]});
    }
    vector<char> removed(n + 1, 0);
    vector<int> parent(n + 1, 0), size(n + 1, 0), partners(n + 1, 0), roots = {1};
    while (!roots.empty()) {
        int root = roots.back();
        roots.pop_back();
        parent[root] = 0;
        vector<int> order = {root};
        for (size_t i = 0; i < order.size(); i++) {
            int u = order[i];
            for (auto [v, w] : road[u])
                if (v != parent[u] && !removed[v]) { parent[v] = u; order.push_back(v); }
        }
        for (int u : order) size[u] = 1;
        int centre = root;
        for (int i = order.size() - 1; i >= 0; i--) {
            int u = order[i];
            if (2 * size[u] >= (int)order.size()) { centre = u; break; }
            size[parent[u]] += size[u];
        }
        vector<Spot> whole = {{centre, 0}};
        countGroup(whole, -1, reach, partners);
        for (auto [first, length] : road[centre]) {
            if (removed[first]) continue;
            vector<Spot> branch = {{first, length}};
            parent[first] = centre;
            for (size_t i = 0; i < branch.size(); i++) {
                Spot s = branch[i];
                for (auto [v, w] : road[s.first])
                    if (v != parent[s.first] && !removed[v]) { parent[v] = s.first; branch.push_back({v, s.second + w}); }
            }
            countGroup(branch, -1, reach, partners);
            whole.insert(whole.end(), branch.begin(), branch.end());
        }
        countGroup(whole, 1, reach, partners);
        removed[centre] = 1;  // viz: centre
        for (auto [v, w] : road[centre])
            if (!removed[v]) roots.push_back(v);
    }
    return vector<int>(partners.begin() + 1, partners.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> r(n);
    for (auto& x : r) cin >> x;
    vector<array<int, 3>> edges(n - 1);
    for (auto& e : edges) cin >> e[0] >> e[1] >> e[2];
    vector<int> out = mailPartners(n, r, edges);
    for (int i = 0; i < n; i++) cout << out[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
