#include <bits/stdc++.h>
using namespace std;

const int TOP = 1 << 17;

// a[0] is the ticket of day 1. queries holds (l, r). Return the answers in order.
vector<int> countBatches(int n, const vector<int>& a, int g, const vector<pair<int, int>>& queries) {
    vector<int> tree(2 * TOP, 0), bit(n + 2, 0), low(TOP, 0), high(TOP, 0), answer(queries.size());
    set<int> live;
    auto add = [&](int i, int d) {
        for (; i <= n; i += i & -i) bit[i] += d;
    };
    auto drop = [&](int v) {
        add(low[v], -1);
        add(high[v] + 1, 1);
    };
    auto latest = [&](int lo, int hi) {
        int best = 0;
        for (lo += TOP, hi += TOP + 1; lo < hi; lo >>= 1, hi >>= 1) {
            if (lo & 1) best = std::max(best, tree[lo++]);
            if (hi & 1) best = std::max(best, tree[--hi]);
        }
        return best;
    };
    vector<vector<pair<int, int>>> waiting(n + 1);
    for (int i = 0; i < (int)queries.size(); i++) waiting[queries[i].second].push_back({queries[i].first, i});
    for (int r = 1; r <= n; r++) {
        int u = a[r - 1];
        auto it = live.lower_bound(u - g);
        while (it != live.end() && *it < u) {
            drop(*it);
            it = live.erase(it);
        }
        if (live.count(u)) drop(u);
        else live.insert(u);
        for (int node = u + TOP; node; node >>= 1) tree[node] = r;
        low[u] = latest(u + 1, std::min(TOP - 1, u + g)) + 1;
        high[u] = r;
        add(low[u], 1);
        add(r + 1, -1);  // viz: day
        for (auto& [l, k] : waiting[r]) {
            int total = 0;
            for (int i = l; i; i &= i - 1) total += bit[i];
            answer[k] = total;  // viz: ask
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, g;
    cin >> n >> q >> g;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<pair<int, int>> queries(q);
    for (auto& [l, r] : queries) cin >> l >> r;
    for (int x : countBatches(n, a, g, queries)) cout << x << '\n';
    return 0;
}
