#include <bits/stdc++.h>
using namespace std;

int strongestMix(int n, int k, const vector<int>& u, const vector<int>& v, const vector<int>& c) {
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
    int best = 0;
    vector<int> mix(n + 1, 0), used(n + 1, 0), todo(1, 1);
    vector<array<int, 3>> trie;
    while (!todo.empty()) {
        int start = todo.back();
        todo.pop_back();
        int centre = centreOf(start);
        gone[centre] = 1;
        mix[centre] = used[centre] = 0;
        trie.assign(1, {0, 0, 0});
        for (int bit = 15, node = 0; bit >= 0; bit--) {
            trie[node][0] = trie.size();
            node = trie.size();
            trie.push_back({0, 0, 0});
        }
        for (auto [b, first] : adj[centre]) {
            if (gone[b]) continue;
            pe[b] = first;
            walk(b, centre);
            for (int x : part) {
                int value = mix[x] = mix[up[x]] ^ c[pe[x]];
                int room = k - (used[x] = used[up[x]] + 1);
                if (room < 0) continue;
                int node = 0, got = 0;
                for (int bit = 15; bit >= 0; bit--) {
                    int have = value >> bit & 1;
                    int want = trie[node][!have];
                    if (want && trie[want][2] <= room) {
                        node = want;
                        got |= 1 << bit;
                    } else {
                        node = trie[node][have];
                    }
                }
                best = max(best, got);
            }
            for (int x : part) {
                int value = mix[x], longness = used[x];
                if (longness > k) continue;
                int node = 0;
                for (int bit = 15; bit >= 0; bit--) {
                    int side = value >> bit & 1;
                    int child = trie[node][side];
                    if (!child) {
                        child = trie.size();
                        trie[node][side] = child;
                        trie.push_back({0, 0, longness});
                    } else {
                        trie[child][2] = min(trie[child][2], longness);
                    }
                    node = child;
                }
            }
            todo.push_back(b);
        }
        int found = best;  // viz: centre
        (void)found;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> u(n - 1), v(n - 1), c(n - 1);
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i] >> c[i];
    cout << strongestMix(n, k, u, v, c) << '\n';
    return 0;
}
