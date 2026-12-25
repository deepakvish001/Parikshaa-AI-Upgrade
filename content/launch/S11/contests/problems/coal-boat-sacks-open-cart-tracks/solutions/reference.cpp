#include <bits/stdc++.h>
using namespace std;

struct Port {
    vector<vector<pair<int, int>>> tree;
    vector<int> top, size, joined;
    vector<long long> tag, base;
    void cover(int node, int low, int high, int from, int to, pair<int, int> edge) {
        if (to <= low || high <= from) return;
        if (from <= low && high <= to) {
            tree[node].push_back(edge);
            return;
        }
        int mid = (low + high) / 2;
        cover(2 * node, low, mid, from, to, edge);
        cover(2 * node + 1, mid, high, from, to, edge);
    }
    int root(int x) {
        while (top[x] != x) x = top[x];
        return x;
    }
    void walk(int node, int low, int high, const vector<int>& c) {
        size_t mark = joined.size();
        for (auto [a, b] : tree[node]) {
            int x = root(a), y = root(b);
            if (x == y) continue;
            if (size[x] < size[y]) swap(x, y);
            top[y] = x;
            size[x] += size[y];
            base[y] = tag[x];
            joined.push_back(y);
        }
        if (high - low == 1) {
            tag[root(1)] += c[low];  // viz: day
        } else {
            int mid = (low + high) / 2;
            walk(2 * node, low, mid, c);
            walk(2 * node + 1, mid, high, c);
        }
        while (joined.size() > mark) {
            int child = joined.back();
            joined.pop_back();
            int parent = top[child];
            tag[child] += tag[parent] - base[child];
            size[parent] -= size[child];
            top[child] = child;
        }
    }
};
// day i changes the pair u[i], v[i] and brings c[i] sacks. Return the n totals.
vector<long long> coalSacks(int n, int q, const vector<int>& u, const vector<int>& v, const vector<int>& c) {
    Port port;
    port.tree.resize(4 * q);
    port.top.resize(n + 1);
    iota(port.top.begin(), port.top.end(), 0);
    port.size.assign(n + 1, 1);
    port.tag.assign(n + 1, 0);
    port.base.assign(n + 1, 0);
    map<pair<int, int>, int> since;
    for (int day = 0; day < q; day++) {
        pair<int, int> key = minmax(u[day], v[day]);
        auto it = since.find(key);
        if (it == since.end()) since[key] = day;
        else {
            port.cover(1, 0, q, it->second, day, key);
            since.erase(it);
        }
    }
    for (auto& [key, day] : since) port.cover(1, 0, q, day, q, key);
    port.walk(1, 0, q, c);
    return vector<long long>(port.tag.begin() + 1, port.tag.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> u(q), v(q), c(q);
    for (int i = 0; i < q; i++) cin >> u[i] >> v[i] >> c[i];
    vector<long long> total = coalSacks(n, q, u, v, c);
    for (int i = 0; i < n; i++) cout << total[i] << " \n"[i == n - 1];
    return 0;
}
