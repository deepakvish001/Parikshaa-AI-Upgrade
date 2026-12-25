#include <bits/stdc++.h>
using namespace std;

struct Rails {
    vector<int> up, side, sz;
    vector<pair<int, int>> trail;
    int parts, odd = 0;
    Rails(int n) : up(n + 1), side(n + 1, 0), sz(n + 1, 1), parts(n) {
        iota(up.begin(), up.end(), 0);
    }
    void add(int u, int v) {
        int p = 0;
        while (up[u] != u) p ^= side[u], u = up[u];
        while (up[v] != v) p ^= side[v], v = up[v];
        if (u == v) {
            if (true) {
                odd++;
                trail.push_back({0, 0});
            }
            return;
        }
        if (sz[u] < sz[v]) swap(u, v);
        up[v] = u;
        side[v] = p ^ 1;
        sz[u] += sz[v];
        parts--;
        trail.push_back({v, u});
    }
    void undo(size_t mark) {
        while (trail.size() > mark) {
            auto [v, u] = trail.back();
            trail.pop_back();
            if (v) {
                up[v] = v;
                side[v] = 0;
                sz[u] -= sz[v];
                parts++;
            } else {
                odd--;
            }
        }
    }
};

void firstEnds(Rails& d, const vector<pair<int, int>>& e, vector<int>& found, bool wantOdd, int a, int b, int lo, int hi) {
    if (a > b) return;
    int m = e.size(), mid = (a + b) / 2;
    size_t start = d.trail.size();
    for (int i = mid; i < min(b + 1, lo); i++) d.add(e[i].first, e[i].second);
    int end = max(lo, mid);
    while (end < m) {
        d.add(e[end].first, e[end].second);
        if (wantOdd ? d.odd > 0 : d.parts == 1) break;
        end++;
    }
    found[mid] = end;  // viz: found
    d.undo(start);
    for (int i = mid; i < min(b + 1, lo); i++) d.add(e[i].first, e[i].second);
    firstEnds(d, e, found, wantOdd, a, mid - 1, lo, end);
    d.undo(start);
    for (int i = max(lo, b + 1); i < end; i++) d.add(e[i].first, e[i].second);
    firstEnds(d, e, found, wantOdd, mid + 1, b, end, hi);
    d.undo(start);
}
// edges holds the cables (u, v) in log order, 1-based. Return the number of good runs.
long long countRuns(int n, const vector<pair<int, int>>& edges) {
    int m = edges.size();
    Rails d(n);
    vector<int> joined(m, m), broken(m, m);
    firstEnds(d, edges, joined, false, 0, m - 1, 0, m);
    firstEnds(d, edges, broken, true, 0, m - 1, 0, m);
    long long good = 0;
    for (int l = 0; l < m; l++) good += max(0, broken[l] - joined[l]);
    return good;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> edges(m);
    for (auto& e : edges) cin >> e.first >> e.second;
    cout << countRuns(n, edges) << '\n';
    return 0;
}
