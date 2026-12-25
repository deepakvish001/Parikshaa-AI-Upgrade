#include <bits/stdc++.h>
using namespace std;

struct Tube {
    int u, v, l, r;
};

// Return the totals of rooms 1..n.
vector<int> deskMinutes(int n, int T, const vector<Tube>& tubes) {
    vector<int> times = {0, T};
    for (const Tube& t : tubes) {
        times.push_back(t.l);
        times.push_back(t.r);
    }
    sort(times.begin(), times.end());
    times.erase(unique(times.begin(), times.end()), times.end());
    auto at = [&](int t) { return int(lower_bound(times.begin(), times.end(), t) - times.begin()); };
    int leaves = times.size() - 1;
    vector<vector<pair<int, int>>> tree(4 * leaves);
    function<void(int, int, int, int, int, pair<int, int>)> place =
        [&](int node, int low, int high, int first, int last, pair<int, int> tube) {
            if (first <= low && high <= last) {
                tree[node].push_back(tube);
                return;
            }
            int mid = (low + high) / 2;
            if (first <= mid) place(2 * node, low, mid, first, last, tube);
            if (last > mid) place(2 * node + 1, mid + 1, high, first, last, tube);
        };
    for (const Tube& t : tubes) place(1, 0, leaves - 1, at(t.l), at(t.r) - 1, {t.u, t.v});

    vector<int> parent(n + 1), sz(n + 1, 1), total(n + 1, 0), base(n + 1, 0), history;
    for (int i = 0; i <= n; i++) parent[i] = i;
    function<void(int, int, int)> walk = [&](int node, int low, int high) {
        size_t mark = history.size();
        for (auto [u, v] : tree[node]) {
            while (parent[u] != u) u = parent[u];
            while (parent[v] != v) v = parent[v];
            if (u != v) {
                if (sz[u] < sz[v]) swap(u, v);
                parent[v] = u;
                sz[u] += sz[v];
                base[v] = total[u];
                history.push_back(v);
            }
        }
        if (low < high) {
            int mid = (low + high) / 2;
            walk(2 * node, low, mid);
            walk(2 * node + 1, mid + 1, high);
        } else {
            int desk = 1;
            while (parent[desk] != desk) desk = parent[desk];
            total[desk] += times[low + 1] - times[low];  // viz: add
        }
        while (history.size() > mark) {
            int child = history.back();
            history.pop_back();
            int root = parent[child];
            total[child] += total[root] - base[child];
            sz[root] -= sz[child];
            parent[child] = child;
        }
    };
    walk(1, 0, leaves - 1);
    return vector<int>(total.begin() + 1, total.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, T;
    cin >> n >> m >> T;
    vector<Tube> tubes(m);
    for (Tube& t : tubes) cin >> t.u >> t.v >> t.l >> t.r;
    for (int x : deskMinutes(n, T, tubes)) cout << x << ' ';
    cout << '\n';
    return 0;
}
