#include <bits/stdc++.h>
using namespace std;

static int nv;
static vector<int> tin, ordr, par, sz, heavyHead;
static vector<long long> far_;

int lca(int a, int b) {
    while (heavyHead[a] != heavyHead[b]) {
        if (tin[heavyHead[a]] < tin[heavyHead[b]]) swap(a, b);
        a = par[heavyHead[a]];
    }
    return tin[a] < tin[b] ? a : b;
}

long long dist(int a, int b) { return far_[a] + far_[b] - 2 * far_[lca(a, b)]; }

pair<int, int> joinEnds(pair<int, int> L, pair<int, int> R) {
    if (!L.first) return R;
    if (!R.first) return L;
    pair<int, int> all[6] = {L, R, {L.first, R.first}, {L.first, R.second}, {L.second, R.first}, {L.second, R.second}};
    pair<int, int> best = all[0];
    long long length = -1;
    for (auto& p : all) {
        long long d = dist(p.first, p.second);
        if (d > length) length = d, best = p;
    }
    return best;
}
// cables holds {x, y, len}; each report is {v, broken cable numbers}. Return the answers.
vector<long long> farthestAfterCuts(int n, const vector<array<int, 3>>& cables, const vector<pair<int, vector<int>>>& reports) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (auto& [x, y, len] : cables) {
        near[x].push_back({y, len});
        near[y].push_back({x, len});
    }
    par.assign(n + 1, 0);
    far_.assign(n + 1, 0);
    tin.assign(n + 1, 0);
    sz.assign(n + 1, 1);
    heavyHead.assign(n + 1, 1);
    vector<int> first = {1}, heavy(n + 1, 0);
    for (size_t i = 0; i < first.size(); i++) {
        int x = first[i];
        for (auto [y, len] : near[x]) {
            if (y == par[x]) continue;
            par[y] = x;
            far_[y] = far_[x] + len;
            first.push_back(y);
        }
    }
    for (int i = n - 1; i > 0; i--) {
        int x = first[i], p = par[x];
        sz[p] += sz[x];
        if (!heavy[p] || sz[heavy[p]] < sz[x]) heavy[p] = x;
    }
    ordr.clear();
    vector<int> stack = {1};
    while (!stack.empty()) {
        int x = stack.back();
        stack.pop_back();
        tin[x] = ordr.size();
        ordr.push_back(x);
        for (auto [y, len] : near[x]) {
            if (y != par[x] && y != heavy[x]) {
                heavyHead[y] = y;
                stack.push_back(y);
            }
        }
        if (heavy[x]) {
            heavyHead[heavy[x]] = heavyHead[x];
            stack.push_back(heavy[x]);
        }
    }
    int size = 1;
    while (size < n) size *= 2;
    vector<pair<int, int>> ends(2 * size, {0, 0});
    for (int i = 0; i < n; i++) ends[size + i] = {ordr[i], ordr[i]};
    for (int node = size - 1; node > 0; node--) ends[node] = joinEnds(ends[2 * node], ends[2 * node + 1]);
    vector<long long> answers;
    for (auto& [v, broken] : reports) {
        vector<int> cut;
        for (int j : broken) {
            int x = cables[j - 1][0], y = cables[j - 1][1];
            cut.push_back(par[y] == x ? y : x);
        }
        sort(cut.begin(), cut.end(), [&](int a, int b) { return tin[a] < tin[b]; });
        int top = 1;
        for (int c : cut)
            if (tin[c] <= tin[v] && tin[v] < tin[c] + sz[c]) top = c;  // viz: above
        int start = tin[top], stop = tin[top] + sz[top];
        vector<pair<int, int>> ranges;
        for (int c : cut) {
            if (start <= tin[c] && tin[c] < stop && c != top) {
                ranges.push_back({start, tin[c]});  // viz: hole
                start = tin[c] + sz[c];
            }
        }
        ranges.push_back({start, stop});
        long long best = 0;
        auto look = [&](int node) {
            best = max({best, dist(v, ends[node].first), dist(v, ends[node].second)});  // viz: block
        };
        for (auto [a, b] : ranges) {
            for (int lo = a + size, hi = b + size; lo < hi; lo /= 2, hi /= 2) {
                if (lo & 1) look(lo++);
                if (hi & 1) look(--hi);
            }
        }
        answers.push_back(best);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 3>> cables(n - 1);
    for (auto& c : cables) cin >> c[0] >> c[1] >> c[2];
    vector<pair<int, vector<int>>> reports(q);
    for (auto& r : reports) {
        int k;
        cin >> r.first >> k;
        r.second.resize(k);
        for (int& j : r.second) cin >> j;
    }
    for (long long d : farthestAfterCuts(n, cables, reports)) cout << d << '\n';
    return 0;
}
