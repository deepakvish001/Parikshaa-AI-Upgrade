#include <bits/stdc++.h>
using namespace std;

vector<int> smallestReach(int n, const vector<int>& a, const vector<int>& u, const vector<int>& v, const vector<int>& s, const vector<long long>& need) {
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
    vector<vector<long long>> sums(1);
    vector<int> far(n + 1, 0), todo(1, 1);
    while (!todo.empty()) {
        int start = todo.back();
        todo.pop_back();
        int c = centreOf(start);
        gone[c] = 1;
        far[c] = 0;
        int whole = sums.size();
        sums.push_back({a[c]});
        above[c].push_back({whole, 0, 0});
        for (auto [b, first] : adj[c]) {
            if (gone[b]) continue;
            pe[b] = first;
            walk(b, c);
            int own = sums.size();
            sums.push_back({0});
            for (int y : part) {
                int d = far[y] = far[up[y]] + 1;
                if (d == (int)sums[own].size()) sums[own].push_back(0);
                if (d == (int)sums[whole].size()) sums[whole].push_back(0);
                sums[own][d] += a[y];
                sums[whole][d] += a[y];
                above[y].push_back({whole, own, d});
            }
            for (size_t i = 1; i < sums[own].size(); i++) sums[own][i] += sums[own][i - 1];
            todo.push_back(b);
        }
        for (size_t i = 1; i < sums[whole].size(); i++) sums[whole][i] += sums[whole][i - 1];
    }
    auto within = [&](int at, int r) {
        long long total = 0;
        for (auto [whole, own, d] : above[at]) {
            int left = r - d;
            if (left < 0) continue;
            total += sums[whole][min(left, (int)sums[whole].size() - 1)];
            if (own) total -= sums[own][min(left, (int)sums[own].size() - 1)];
        }
        return total;
    };
    vector<int> answers;
    for (size_t k = 0; k < s.size(); k++) {
        int low = 0, high = sums[1].size();
        while (low < high) {
            int mid = (low + high) / 2;
            long long water = within(s[k], mid);  // viz: try
            if (water >= need[k]) high = mid;
            else low = mid + 1;
        }
        answers.push_back(within(s[k], low) >= need[k] ? low : -1);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n + 1, 0), u(n - 1), v(n - 1), s(q);
    vector<long long> need(q);
    for (int i = 1; i <= n; i++) cin >> a[i];
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i];
    for (int k = 0; k < q; k++) cin >> s[k] >> need[k];
    for (int r : smallestReach(n, a, u, v, s, need)) cout << r << '\n';
    return 0;
}
