#include <bits/stdc++.h>
using namespace std;

vector<int> reachingPumps(int n, const vector<int>& u, const vector<int>& v, const vector<int>& type, const vector<int>& x, const vector<int>& r) {
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int e = 0; e < n - 1; e++) {
        adj[u[e]].push_back({v[e], e});
        adj[v[e]].push_back({u[e], e});
    }
    vector<char> gone(n + 1, 0);
    vector<int> up(n + 1, 0), pe(n + 1, 0), sz(n + 1, 0), part;
    auto walk = [&](int root, int parent) {
        up[root] = parent;
        part.assign(1, root);
        for (size_t i = 0; i < part.size(); i++) {
            int x = part[i];
            for (auto [y, e] : adj[x])
                if (y != up[x] && !gone[y]) {
                    up[y] = x;
                    pe[y] = e;
                    part.push_back(y);
                }
        }
    };
    auto centreOf = [&](int start) {
        walk(start, 0);
        for (int x : part) sz[x] = 1;
        for (int i = (int)part.size() - 1; i >= 0; i--) {
            int x = part[i];
            if (2 * sz[x] >= (int)part.size()) return x;
            sz[up[x]] += sz[x];
        }
        return start;
    };
    vector<vector<array<int, 3>>> above(n + 1);
    vector<vector<int>> trees(1, vector<int>(1, 0));
    vector<int> far(n + 1, 0), todo(1, 1);
    while (!todo.empty()) {
        int start = todo.back();
        todo.pop_back();
        int c = centreOf(start);
        gone[c] = 1;
        int whole = trees.size();
        trees.emplace_back(part.size() + 1, 0);
        above[c].push_back({whole, 0, 0});
        for (auto [b, first] : adj[c]) {
            if (gone[b]) continue;
            pe[b] = first;
            far[c] = 0;
            walk(b, c);
            int own = trees.size();
            trees.emplace_back(part.size() + 2, 0);
            for (int y : part) {
                far[y] = far[up[y]] + 1;
                above[y].push_back({whole, own, far[y]});
            }
            todo.push_back(b);
        }
    }
    auto put = [&](int at, int reach, int sign) {
        for (auto [whole, own, d] : above[at]) {
            int left = reach - d;
            if (left < 0) continue;
            for (int g : {whole, own}) {
                if (!g) continue;
                int size = trees[g].size() - 1;
                if (left > size - 1) continue;
                for (int i = size - left; i <= size; i += i & -i) trees[g][i] += sign;
            }
        }
    };
    auto covering = [&](int g, int d) {
        int total = 0;
        for (int i = (int)trees[g].size() - 1 - d; i > 0; i &= i - 1) total += trees[g][i];
        return total;
    };
    vector<int> now(n + 1, -1), answers;
    for (size_t j = 0; j < type.size(); j++) {
        int at = x[j], kind = type[j];
        if (kind == 3) {
            int total = 0;
            for (auto [whole, own, d] : above[at]) {
                total += covering(whole, d);
                if (own) total -= covering(own, d);
            }
            answers.push_back(total);
        } else {
            if (now[at] >= 0) put(at, now[at], -1);
            now[at] = kind == 1 ? r[j] : -1;
            if (now[at] >= 0) put(at, now[at], 1);
        }
        int live = now[at];  // viz: event
        (void)live;
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> u(n - 1), v(n - 1), type(q), x(q), r(q, 0);
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i];
    for (int j = 0; j < q; j++) {
        cin >> type[j] >> x[j];
        if (type[j] == 1) cin >> r[j];
    }
    for (int a : reachingPumps(n, u, v, type, x, r)) cout << a << '\n';
    return 0;
}
