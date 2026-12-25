#include <bits/stdc++.h>
using namespace std;

struct Order { int u, v, a, b; };

// w[i] and parent[i] are for moulds numbered from 1 (parent[1] is 0). Return the smallest cost of every order.
vector<long long> recastCost(const vector<int>& w, const vector<int>& parent, const vector<Order>& orders) {
    int n = w.size() - 1;
    vector<int> values(w.begin() + 1, w.end());
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    int top = values.size() - 1;
    vector<int> lft(1, 0), rgt(1, 0), num(1, 0);
    vector<long long> tot(1, 0);
    function<int(int, int, int, int, int)> addOne = [&](int old, int lo, int hi, int at, int weight) {
        int now = num.size();
        lft.push_back(lft[old]);
        rgt.push_back(rgt[old]);
        num.push_back(num[old] + 1);
        tot.push_back(tot[old] + weight);
        if (lo < hi) {
            int mid = (lo + hi) / 2;
            if (at <= mid) {
                int child = addOne(lft[old], lo, mid, at, weight);
                lft[now] = child;
            } else {
                int child = addOne(rgt[old], mid + 1, hi, at, weight);
                rgt[now] = child;
            }
        }
        return now;
    };
    vector<int> root(n + 1, 0), depth(n + 1, 0);
    vector<vector<int>> up(15, vector<int>(n + 1, 0));
    for (int i = 1; i <= n; i++) {
        int f = parent[i];
        up[0][i] = f;
        for (int j = 1; j < 15; j++) up[j][i] = up[j - 1][up[j - 1][i]];
        depth[i] = depth[f] + 1;
        int at = lower_bound(values.begin(), values.end(), w[i]) - values.begin();
        root[i] = addOne(root[f], 0, top, at, w[i]);
    }
    vector<long long> costs;
    for (const Order& o : orders) {
        int x = o.u, y = o.v;
        if (depth[x] < depth[y]) swap(x, y);
        int gap = depth[x] - depth[y];
        for (int j = 0; j < 15; j++)
            if (gap >> j & 1) x = up[j][x];
        if (x != y) {
            for (int j = 14; j >= 0; j--)
                if (up[j][x] != up[j][y]) x = up[j][x], y = up[j][y];
            x = parent[x];
        }
        int c = root[o.u], d = root[o.v], e = root[x], f = root[parent[x]];
        long long m = num[c] + num[d] - num[e] - num[f];
        long long total = tot[c] + tot[d] - tot[e] - tot[f];
        long long k = (m * o.b + o.a + o.b - 1) / (o.a + o.b);  // viz: rank
        int lo = 0, hi = top;
        long long below = 0, lowSum = 0;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            int here = num[lft[c]] + num[lft[d]] - num[lft[e]] - num[lft[f]];
            if (k <= here) {  // viz: walk
                c = lft[c], d = lft[d], e = lft[e], f = lft[f], hi = mid;
            } else {
                k -= here;
                below += here;
                lowSum += tot[lft[c]] + tot[lft[d]] - tot[lft[e]] - tot[lft[f]];
                c = rgt[c], d = rgt[d], e = rgt[e], f = rgt[f], lo = mid + 1;
            }
        }
        long long best = values[lo];
        costs.push_back(o.a * (best * below - lowSum) + o.b * (total - lowSum - best * (m - below)));
    }
    return costs;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> w(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> w[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    vector<Order> orders(q);
    for (auto& o : orders) cin >> o.u >> o.v >> o.a >> o.b;
    for (long long cost : recastCost(w, parent, orders)) cout << cost << '\n';
    return 0;
}
