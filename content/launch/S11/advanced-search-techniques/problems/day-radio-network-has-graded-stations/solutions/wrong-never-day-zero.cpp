#include <bits/stdc++.h>
using namespace std;

struct Request {
    int u, lo, hi, k;
};

// links[d] = {u, v}, stations from 1. Return the day of every request.
vector<int> firstDays(const vector<int>& h, const vector<pair<int, int>>& links, const vector<Request>& requests) {
    int n = h.size(), m = links.size(), q = requests.size();
    vector<int> parent(n), size(n, 1), nxt(n, -1), tail(n);
    for (int i = 0; i < n; i++) parent[i] = tail[i] = i;
    auto find_ = [&](int x) {
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    };
    auto unite = [&](int u, int v) -> pair<int, int> {
        int a = find_(u - 1), b = find_(v - 1);
        if (a == b) return {-1, -1};
        if (size[a] < size[b]) swap(a, b);
        parent[b] = a;
        size[a] += size[b];
        return {a, b};
    };
    for (auto& link : links) {
        auto [a, b] = unite(link.first, link.second);
        if (a >= 0) {
            nxt[tail[a]] = b;
            tail[a] = tail[b];
        }
    }
    int base = 1;
    while (base < n) base *= 2;
    vector<vector<int>> tree(2 * base);
    vector<int> place(n);
    int filled = 0;
    for (int root = 0; root < n; root++)
        if (find_(root) == root)
            for (int x = root; x >= 0; x = nxt[x]) {
                place[x] = filled;
                tree[base + filled++] = {h[x]};
            }
    for (int i = base - 1; i > 0; i--) merge(tree[2 * i].begin(), tree[2 * i].end(), tree[2 * i + 1].begin(), tree[2 * i + 1].end(), back_inserter(tree[i]));
    vector<int> lo(q, min(1, m)), hi(q, m + 1);
    while (true) {
        vector<vector<int>> ask(m + 1);
        bool active = false;
        for (int j = 0; j < q; j++)
            if (lo[j] < hi[j]) {
                ask[(lo[j] + hi[j]) / 2].push_back(j);
                active = true;
            }
        if (!active) break;
        for (int i = 0; i < n; i++) parent[i] = i, size[i] = 1;
        for (int day = 0; day <= m; day++) {
            if (day) unite(links[day - 1].first, links[day - 1].second);
            for (int j : ask[day]) {
                const Request& w = requests[j];
                int root = find_(w.u - 1), got = 0;
                auto count_in = [&](const vector<int>& row) { got += upper_bound(row.begin(), row.end(), w.hi) - lower_bound(row.begin(), row.end(), w.lo); };
                for (int a = place[root] + base, b = a + size[root]; a < b; a /= 2, b /= 2) {
                    if (a & 1) count_in(tree[a++]);
                    if (b & 1) count_in(tree[--b]);
                }
                if (got >= w.k) hi[j] = day;  // viz: test
                else lo[j] = day + 1;
            }
        }
    }
    for (int& d : lo)
        if (d > m) d = -1;
    return lo;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    vector<pair<int, int>> links(m);
    for (auto& e : links) cin >> e.first >> e.second;
    vector<Request> requests(q);
    for (auto& w : requests) cin >> w.u >> w.lo >> w.hi >> w.k;
    for (int d : firstDays(h, links, requests)) cout << d << '\n';
    return 0;
}
