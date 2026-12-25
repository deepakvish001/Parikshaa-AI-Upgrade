#include <bits/stdc++.h>
using namespace std;

vector<long long> fillingCosts(int n, const vector<int>& u, const vector<int>& v, const vector<int>& type, const vector<int>& x) {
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
    vector<long long> cnt(2 * n + 1, 0), one(2 * n + 1, 0), two(2 * n + 1, 0);
    vector<int> far(n + 1, 0), todo(1, 1);
    int groups = 0;
    while (!todo.empty()) {
        int start = todo.back();
        todo.pop_back();
        int c = centreOf(start);
        gone[c] = 1;
        int whole = ++groups;
        above[c].push_back({whole, 0, 0});
        for (auto [b, first] : adj[c]) {
            if (gone[b]) continue;
            pe[b] = first;
            far[c] = 0;
            ++groups;
            walk(b, c);
            for (int y : part) {
                far[y] = far[up[y]] + 1;
                above[y].push_back({whole, groups, far[y]});
            }
            todo.push_back(b);
        }
    }
    vector<char> isOpen(n + 1, 0);
    vector<long long> answers;
    for (size_t j = 0; j < type.size(); j++) {
        int at = x[j];
        if (type[j] == 1) {
            isOpen[at] ^= 1;
            long long sign = isOpen[at] ? 1 : -1;
            for (auto [whole, branch, d] : above[at])
                for (int g : {whole, branch}) {
                    cnt[g] += sign;
                    one[g] += sign * d;
                    two[g] += sign * d * d;
                }
        } else {
            long long total = 0;
            for (auto [whole, branch, d] : above[at]) {
                long long c0 = cnt[whole], c1 = one[whole], c2 = two[whole];
                if (branch < 0) {
                    c0 -= cnt[branch];
                    c1 -= one[branch];
                    c2 -= two[branch];
                }
                total += c0 * d * d + 2 * d * c1 + c2;
            }
            answers.push_back(total);  // viz: ask
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> u(n - 1), v(n - 1), type(q), x(q);
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i];
    for (int j = 0; j < q; j++) cin >> type[j] >> x[j];
    for (long long a : fillingCosts(n, u, v, type, x)) cout << a << '\n';
    return 0;
}
