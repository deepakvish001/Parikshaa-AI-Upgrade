#include <bits/stdc++.h>
using namespace std;

struct Item {
    int d, s, v;
};

vector<int> countPartners(int n, const vector<int>& a, const vector<int>& b, const vector<int>& r) {
    vector<vector<int>> near(n + 1);
    for (size_t i = 0; i < a.size(); i++) {
        near[a[i]].push_back(b[i]);
        near[b[i]].push_back(a[i]);
    }
    vector<int> parent(n + 1, 0), sz(n + 1, 0), result(n + 1, 0), dist(n + 1, 0), tree(n + 2, 0);
    vector<char> removed(n + 1, 0);
    auto process = [&](const vector<int>& nodes, int sign) {
        vector<Item> kept;
        int top = 0;
        for (int v : nodes) {
            if (r[v - 1] >= dist[v]) {
                kept.push_back({dist[v], r[v - 1] - dist[v], v});
                top = max(top, dist[v] + 1);
            }
        }
        vector<Item> waiting = kept;
        sort(kept.begin(), kept.end(), [](const Item& x, const Item& y) { return x.d > y.d; });
        sort(waiting.begin(), waiting.end(), [](const Item& x, const Item& y) { return x.s > y.s; });
        fill(tree.begin(), tree.begin() + top + 1, 0);
        size_t p = 0;
        for (const Item& it : kept) {
            while (p < waiting.size() && waiting[p].s >= it.d) {
                for (int i = waiting[p].d + 1; i <= top; i += i & -i) tree[i]++;
                p++;
            }
            int got = 0;
            for (int i = min(it.s + 1, top); i > 0; i -= i & -i) got += tree[i];
            result[it.v] += sign * got;
        }
    };
    for (int s = 1; s <= n; s++) {
        vector<pair<int, int>> todo{{s, 0}};
        dist[s] = 0;
        for (size_t i = 0; i < todo.size(); i++) {
            auto [x, up] = todo[i];
            if (x != s && dist[x] <= r[s - 1] && dist[x] <= r[x - 1]) result[s]++;
            for (int y : near[x]) {
                if (y != up) {
                    dist[y] = dist[x] + 1;
                    todo.push_back({y, x});
                }
            }
        }
    }
    vector<int> entries;
    while (!entries.empty()) {
        int start = entries.back();
        entries.pop_back();
        parent[start] = 0;
        vector<int> order{start};
        for (size_t i = 0; i < order.size(); i++) {
            int x = order[i];
            for (int y : near[x]) {
                if (y != parent[x] && !removed[y]) {
                    parent[y] = x;
                    order.push_back(y);
                }
            }
        }
        int total = order.size(), middle = 0;
        for (int x : order) sz[x] = 1;
        for (int i = total - 1; i >= 0; i--) {
            int x = order[i];
            if (middle == 0 && 2 * sz[x] >= total) middle = x;
            if (parent[x]) sz[parent[x]] += sz[x];
        }
        removed[middle] = 1;
        dist[middle] = 0;
        vector<int> everything{middle};
        for (int first : near[middle]) {
            if (removed[first]) continue;
            vector<int> branch{first};
            parent[first] = middle;
            dist[first] = 1;
            for (size_t i = 0; i < branch.size(); i++) {
                int x = branch[i];
                for (int y : near[x]) {
                    if (y != parent[x] && !removed[y]) {
                        parent[y] = x;
                        dist[y] = dist[x] + 1;
                        branch.push_back(y);
                    }
                }
            }
            process(branch, -1);
            everything.insert(everything.end(), branch.begin(), branch.end());
            entries.push_back(first);
        }
        process(everything, 1);
        result[middle]--;  // viz: centre
    }
    return vector<int>(result.begin() + 1, result.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> r(n), a(n - 1), b(n - 1);
    for (int& v : r) cin >> v;
    for (int i = 0; i < n - 1; i++) cin >> a[i] >> b[i];
    for (int v : countPartners(n, a, b, r)) cout << v << ' ';
    cout << '\n';
    return 0;
}
