#include <bits/stdc++.h>
using namespace std;

struct Days {
    int days;
    vector<vector<pair<int, int>>> tree;
    vector<int> up, members, credit, joined;

    void put(int node, int lo, int hi, int l, int r, pair<int, int> lane) {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r) {
            tree[node].push_back(lane);
            return;
        }
        int mid = (lo + hi) / 2;
        put(2 * node, lo, mid, l, r, lane);
        put(2 * node + 1, mid + 1, hi, l, r, lane);
    }

    int root(int x) {
        while (up[x] != x) x = up[x];
        return x;
    }

    void walk(int node, int lo, int hi) {
        size_t mark = joined.size();
        for (auto [u, v] : tree[node]) {
            int a = root(u), b = root(v);
            if (a == b) continue;
            if (members[a] < members[b]) swap(a, b);
            credit[b] -= credit[a];
            up[b] = a;
            members[a] += members[b];
            joined.push_back(b);
        }
        if (lo == hi) {
            credit[root(1)]++;  // viz: day
        } else {
            int mid = (lo + hi) / 2;
            walk(2 * node, lo, mid);
            walk(2 * node + 1, mid + 1, hi);
        }
        while (joined.size() > mark) {
            int b = joined.back();
            joined.pop_back();
            int a = up[b];
            credit[b] += credit[a];
            members[a] -= members[b];
            up[b] = b;
        }
    }
};

// lanes[i] = {u, v, l, r}. Return the answers of workshops 1..n.
vector<int> reachDays(int n, int days, const vector<array<int, 4>>& lanes) {
    Days d;
    d.days = days;
    d.tree.resize(4 * days);
    for (auto& lane : lanes) d.put(1, 1, days, lane[2], lane[3], {lane[0], lane[1]});
    d.up.resize(n + 1);
    for (int i = 0; i <= n; i++) d.up[i] = i;
    d.members.assign(n + 1, 1);
    d.credit.assign(n + 1, 0);
    d.walk(1, 1, days);
    return vector<int>(d.credit.begin() + 1, d.credit.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, days;
    cin >> n >> m >> days;
    vector<array<int, 4>> lanes(m);
    for (auto& lane : lanes) cin >> lane[0] >> lane[1] >> lane[2] >> lane[3];
    vector<int> answer = reachDays(n, days, lanes);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
