#include <bits/stdc++.h>
using namespace std;

struct Arc { int sum, pre, suf, best; };

Arc leafOf(int v) {
    int up = v > 0 ? v : 0;
    return {v, up, up, up};
}

Arc joinArcs(const Arc& a, const Arc& b) {
    return {a.sum + b.sum, std::max(a.pre, a.sum + b.pre), std::max(b.suf, b.sum + a.suf),
            std::max({a.best, b.best, a.suf + b.pre})};
}

// p[i] is the start bay of nozzle i+1. changes holds {i, y}. Return one K per change.
vector<int> longestRides(int m, const vector<int>& p, const vector<pair<int, int>>& changes) {
    int size = 1;
    while (size < m) size *= 2;
    vector<int> cnt(m, 0), start = p, out;
    for (int bay : p) cnt[bay - 1]++;
    vector<Arc> tree(2 * size, leafOf(0));
    for (int x = 0; x < m; x++) tree[size + x] = leafOf(cnt[x] - 1);
    for (int node = size - 1; node > 0; node--) tree[node] = joinArcs(tree[2 * node], tree[2 * node + 1]);
    auto moveAt = [&](int x, int d) {
        cnt[x] += d;
        tree[size + x] = leafOf(cnt[x] - 1);
        for (int node = (size + x) / 2; node > 0; node /= 2) {
            tree[node] = joinArcs(tree[2 * node], tree[2 * node + 1]);  // viz: up
        }
    };
    for (auto [i, y] : changes) {
        moveAt(start[i - 1] - 1, -1);
        moveAt(y - 1, 1);
        start[i - 1] = y;
        out.push_back(std::max(tree[1].best, tree[1].pre + tree[1].suf));  // viz: ans
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n, q;
    cin >> m >> n >> q;
    vector<int> p(n);
    for (int& v : p) cin >> v;
    vector<pair<int, int>> changes(q);
    for (auto& c : changes) cin >> c.first >> c.second;
    for (int k : longestRides(m, p, changes)) cout << k << '\n';
    return 0;
}
