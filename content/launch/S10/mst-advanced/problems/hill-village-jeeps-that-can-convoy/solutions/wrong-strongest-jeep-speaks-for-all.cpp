#include <bits/stdc++.h>
using namespace std;

static int dsuOf[20005];
static int root(int x) {
    while (dsuOf[x] != x) x = dsuOf[x] = dsuOf[dsuOf[x]];
    return x;
}
struct Merge { int bigHead, big, smallHead, small, weight; };
struct Ask { int need, lo, hi; };
// a[0] belongs to village 1. Return the number of pairs that can convoy.
long long convoyPairs(int n, int m, const vector<int>& a, const vector<int>& u, const vector<int>& v, const vector<int>& w) {
    vector<int> size(n + 1, 1), head(n + 1), tail(n + 1), nxt(n + 1, 0);
    for (int x = 1; x <= n; x++) dsuOf[x] = head[x] = tail[x] = x;
    vector<pair<int, int>> roads(m);
    for (int i = 0; i < m; i++) roads[i] = {w[i], i};
    sort(roads.begin(), roads.end());
    vector<Merge> merges;
    for (auto [weight, i] : roads) {
        int p = root(u[i]), r = root(v[i]);
        if (p == r) continue;
        if (size[p] < size[r]) swap(p, r);
        {
            int bp = 0, br = 0;
            for (int t = head[p], k = 0; k < size[p]; k++, t = nxt[t]) bp = max(bp, a[t - 1]);
            for (int t = head[r], k = 0; k < size[r]; k++, t = nxt[t]) br = max(br, a[t - 1]);
            if (bp + br >= weight) merges.push_back({head[p], size[p], head[r], size[r], 0});
        }
        nxt[tail[p]] = head[r];
        tail[p] = tail[r];
        size[p] += size[r];
        dsuOf[r] = p;
    }
    vector<int> order, pos(n + 1);
    for (int r = 1; r <= n; r++)
        if (root(r) == r)
            for (int t = head[r]; t; t = nxt[t]) {
                order.push_back(t);
                pos[t] = order.size();
            }
    long long total = 0;
    vector<Ask> asks;
    for (const Merge& g : merges) {
        int lo = pos[g.bigHead], start = pos[g.smallHead] - 1;
        for (int k = start; k < start + g.small; k++) {
            int need = g.weight - a[order[k] - 1];
            if (need <= 0) total += g.big;
            else asks.push_back({need, lo, lo + g.big - 1});
        }
    }
    sort(asks.begin(), asks.end(), [](const Ask& p, const Ask& q) { return p.need > q.need; });
    vector<pair<int, int>> strong(n);
    for (int t = 1; t <= n; t++) strong[t - 1] = {a[t - 1], t};
    sort(strong.rbegin(), strong.rend());
    vector<int> tree(n + 1, 0);
    int k = 0;
    for (const Ask& q : asks) {
        while (k < n && strong[k].first >= q.need)
            for (int i = pos[strong[k++].second]; i <= n; i += i & -i) tree[i]++;
        for (int i = q.hi; i; i &= i - 1) total += tree[i];
        for (int i = q.lo - 1; i; i &= i - 1) total -= tree[i];
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n), u(m), v(m), w(m);
    for (int& t : a) cin >> t;
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i] >> w[i];
    cout << convoyPairs(n, m, a, u, v, w) << '\n';
    return 0;
}
