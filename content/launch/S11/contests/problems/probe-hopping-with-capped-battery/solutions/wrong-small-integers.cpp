#include <bits/stdc++.h>
using namespace std;

struct Part {
    int total = 0, low = 0, high = 0, fall = 0;
};

static Part joined(const Part& f, const Part& g) {
    return {(int)((unsigned)f.total + g.total), min(f.low, (int)((unsigned)f.total + g.low)),
            max(f.high, (int)((unsigned)f.total + g.high)),
            max({f.fall, g.fall, (int)((unsigned)f.high - f.total - g.low)})};
}
// a[1..n]; an op is {1, x, v, 0, 0} or {2, u, v, c, s}. Return one number for each type 2.
vector<long long> flyProbes(int n, const vector<int>& a, const vector<pair<int, int>>& links,
                            const vector<array<int, 5>>& ops) {
    vector<vector<int>> near(n + 1);
    for (auto& [u, v] : links) {
        near[u].push_back(v);
        near[v].push_back(u);
    }
    vector<int> parent(n + 1, 0), depth(n + 1, 0), order = {1};
    for (size_t h = 0; h < order.size(); h++) {
        int x = order[h];
        for (int y : near[x])
            if (y != parent[x]) {
                parent[y] = x;
                depth[y] = depth[x] + 1;
                order.push_back(y);
            }
    }
    vector<int> below(n + 1, 1), heavy(n + 1, 0), top(n + 1, 0), place(n + 1, 0), who;
    for (int i = n - 1; i > 0; i--) {
        int x = order[i], p = parent[x];
        below[p] += below[x];
        if (!heavy[p] || below[x] > below[heavy[p]]) heavy[p] = x;
    }
    for (int x : order)
        if (x == 1 || heavy[parent[x]] != x)
            for (int y = x; y; y = heavy[y]) {
                top[y] = x;
                place[y] = who.size();
                who.push_back(y);
            }
    int size = 1;
    while (size < n) size *= 2;
    vector<Part> down(2 * size), up(2 * size);
    auto pull = [&](int i) {
        down[i] = joined(down[2 * i], down[2 * i + 1]);
        up[i] = joined(up[2 * i + 1], up[2 * i]);
    };
    for (int i = 0; i < n; i++) {
        long long w = a[who[i]];
        down[size + i] = up[size + i] = {(int)w, (int)w, (int)w, 0};
    }
    for (int i = size - 1; i > 0; i--) pull(i);
    vector<long long> answers;
    for (auto& op : ops) {
        if (op[0] == 1) {
            int i = size + place[op[1]];
            long long w = op[2];
            down[i] = up[i] = {(int)w, (int)w, (int)w, 0};
            for (i /= 2; i; i /= 2) pull(i);
            continue;
        }
        int u = op[1], v = op[2];
        long long c = op[3], charge = op[4];
        vector<pair<int, int>> rising, falling;
        while (top[u] != top[v]) {
            if (depth[top[u]] >= depth[top[v]]) {
                rising.push_back({place[top[u]], place[u]});
                u = parent[top[u]];
            } else {
                falling.push_back({place[top[v]], place[v]});
                v = parent[top[v]];
            }
        }
        if (place[u] >= place[v]) rising.push_back({place[v], place[u]});
        else falling.push_back({place[u], place[v]});
        reverse(falling.begin(), falling.end());
        bool dead = false;
        auto fly = [&](int lo, int hi, bool backwards) {
            vector<int> left, right;
            for (lo += size, hi += size + 1; lo < hi; lo /= 2, hi /= 2) {
                if (lo & 1) left.push_back(lo++);
                if (hi & 1) right.push_back(--hi);
            }
            left.insert(left.end(), right.rbegin(), right.rend());
            if (backwards) reverse(left.begin(), left.end());
            const vector<Part>& table = backwards ? up : down;
            for (int node : left) {
                const Part& whole = table[node];
                if (charge + whole.low >= 0 && whole.fall <= c) {
                    charge = min<long long>(charge + whole.total, c + whole.total - whole.high);
                    continue;
                }
                while (node < size) {
                    int first = backwards ? 2 * node + 1 : 2 * node;
                    const Part& part = table[first];
                    if (charge + part.low >= 0 && part.fall <= c) {
                        charge = min<long long>(charge + part.total, c + part.total - part.high);
                        node = first ^ 1;
                    } else {
                        node = first;
                    }
                }
                charge = -who[node - size];  // viz: die
                dead = true;
                return;
            }
        };
        for (size_t i = 0; i < rising.size() && !dead; i++) fly(rising[i].first, rising[i].second, true);
        for (size_t i = 0; i < falling.size() && !dead; i++) fly(falling[i].first, falling[i].second, false);
        answers.push_back(charge);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, count;
    cin >> n >> count;
    vector<int> a(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    vector<pair<int, int>> links(n - 1);
    for (auto& [u, v] : links) cin >> u >> v;
    vector<array<int, 5>> ops(count);
    for (auto& op : ops) {
        op = {0, 0, 0, 0, 0};
        cin >> op[0] >> op[1] >> op[2];
        if (op[0] == 2) cin >> op[3] >> op[4];
    }
    for (long long x : flyProbes(n, a, links, ops)) cout << x << '\n';
    return 0;
}
