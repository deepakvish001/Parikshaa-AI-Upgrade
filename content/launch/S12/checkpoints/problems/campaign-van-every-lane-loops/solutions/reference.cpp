#include <bits/stdc++.h>
using namespace std;

typedef array<long long, 3> Ends;

static Ends merge_ends(const Ends& a, const Ends& b) {
    return {a[0] + b[0], min(a[0] + b[1], a[1] + b[0]), min({a[0] + b[2], a[1] + b[1], a[2] + b[0]})};
}

// lanes holds {u, v, w}. Return the smallest total length.
long long shortestRound(int n, const vector<array<int, 3>>& lanes) {
    vector<vector<pair<int, int>>> near(n + 1);
    long long total = 0;
    for (auto& [u, v, w] : lanes) {
        near[u].push_back({v, w});
        near[v].push_back({u, w});
        total += w;
    }
    vector<int> depth(n + 1, -1), parent(n + 1, 0), up(n + 1, 0), at(n + 1, 0), looped(n + 1, 0);
    vector<vector<pair<vector<int>, int>>> loops(n + 1);
    vector<int> order = {1}, stack = {1};
    depth[1] = 0;
    while (!stack.empty()) {
        int v = stack.back();
        if (at[v] == (int)near[v].size()) {
            stack.pop_back();
            continue;
        }
        auto [u, w] = near[v][at[v]++];
        if (depth[u] < 0) {
            depth[u] = depth[v] + 1;
            parent[u] = v;
            up[u] = w;
            order.push_back(u);
            stack.push_back(u);
        } else if (u != parent[v] && depth[u] < depth[v]) {
            vector<int> chain;
            for (int x = v; x != u; x = parent[x]) {
                chain.push_back(x);
                looped[x] = 1;
            }
            reverse(chain.begin(), chain.end());
            loops[u].push_back({chain, w});
        }
    }
    const long long INF = 1LL << 60;
    vector<Ends> best(n + 1, Ends{0, 0, 0});
    vector<int> odd(n + 1, 0);
    for (int v = 1; v <= n; v++) odd[v] = near[v].size() & 1;
    vector<vector<int>> children(n + 1);
    for (int i = 1; i < n; i++)
        if (!looped[order[i]]) children[parent[order[i]]].push_back(order[i]);
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i];
        Ends here = best[v];
        for (int c : children[v]) {
            Ends val;
            for (int k = 0; k < 3; k++) val[k] = best[c][k] + (((odd[c] + k) & 1) ? up[c] : 0);
            here = merge_ends(here, val);
            odd[v] ^= odd[c];
        }
        for (auto& [chain, closing] : loops[v]) {
            array<long long, 6> state = {0, INF, INF, up[chain[0]], INF, INF};
            for (size_t j = 0; j < chain.size(); j++) {
                int x = chain[j];
                long long w = j + 1 < chain.size() ? up[chain[j + 1]] : closing;
                array<long long, 6> now;
                now.fill(INF);
                for (int bit = 0; bit < 2; bit++)
                    for (int used = 0; used < 3; used++) {
                        long long cost = state[bit * 3 + used];
                        if (cost >= INF) continue;
                        for (int k = 0; k + used < 3; k++) {
                            int turned = bit ^ odd[x] ^ (k & 1);
                            long long value = cost + best[x][k] + (turned ? w : 0);
                            now[turned * 3 + used + k] = min(now[turned * 3 + used + k], value);
                        }
                    }
                state = now;
                odd[v] ^= odd[x];
            }
            here = merge_ends(here, {min(state[0], state[3]), min(state[1], state[4]), min(state[2], state[5])});
        }
        best[v] = here;  // viz: done
    }
    return total + best[1][2];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> lanes(m);
    for (auto& a : lanes) cin >> a[0] >> a[1] >> a[2];
    cout << shortestRound(n, lanes) << '\n';
    return 0;
}
