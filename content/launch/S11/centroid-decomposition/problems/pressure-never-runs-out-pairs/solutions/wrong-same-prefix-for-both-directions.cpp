#include <bits/stdc++.h>
using namespace std;

static long long matches(const vector<int>& have, vector<int>& want) {
    sort(want.begin(), want.end());
    long long found = 0;
    for (int p : have) found += upper_bound(want.begin(), want.end(), p) - want.begin();
    return found;
}
long long countPairs(int n, int s, const vector<int>& u, const vector<int>& v, const vector<int>& w) {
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
    long long ans = 0;
    vector<int> total(n + 1, 0), inward(n + 1, 0), outward(n + 1, 0), todo(1, 1);
    while (!todo.empty()) {
        int start = todo.back();
        todo.pop_back();
        int c = centreOf(start);
        gone[c] = 1;
        total[c] = inward[c] = outward[c] = 0;
        vector<int> have{s}, want{0};
        for (auto [b, first] : adj[c]) {
            if (gone[b]) continue;
            pe[b] = first;
            walk(b, c);
            vector<int> arrive, need;
            for (int x : part) {
                int p = up[x], step = w[pe[x]];
                total[x] = total[p] + step;
                inward[x] = min(0, step + inward[p]);
                outward[x] = min(outward[p], total[x]);
                if (s + outward[x] >= 0) arrive.push_back(s + total[x]);
                need.push_back(-outward[x]);
            }
            have.insert(have.end(), arrive.begin(), arrive.end());
            want.insert(want.end(), need.begin(), need.end());
            ans -= matches(arrive, need);
            todo.push_back(b);
        }
        ans += matches(have, want) - 1;  // viz: centre
    }
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, s;
    cin >> n >> s;
    vector<int> u(n - 1), v(n - 1), w(n - 1);
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i] >> w[i];
    cout << countPairs(n, s, u, v, w) << '\n';
    return 0;
}
