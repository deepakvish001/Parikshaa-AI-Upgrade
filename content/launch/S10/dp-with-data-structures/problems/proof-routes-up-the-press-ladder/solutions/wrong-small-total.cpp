#include <bits/stdc++.h>
using namespace std;

// p[i] is the senior of worker i (p[1] = 0). offers holds {u, v, w}. Return the best total.
long long bestRoutes(int n, const vector<int>& p, const vector<array<int, 3>>& offers) {
    vector<int> size(n + 1, 1), enter(n + 1, 1), nxt(n + 1, 2);
    for (int i = n; i > 1; i--) size[p[i]] += size[i];
    for (int i = 2; i <= n; i++) {
        enter[i] = nxt[p[i]];
        nxt[p[i]] += size[i];
        nxt[i] = enter[i] + 1;
    }
    vector<long long> tree(n + 2, 0), below(n + 1, 0);
    auto add = [&](int i, long long amount) {
        for (; i <= n; i += i & -i) tree[i] += amount;
    };
    vector<vector<pair<int, int>>> ending(n + 1);
    for (const auto& o : offers) ending[o[1]].push_back({o[0], o[2]});
    long long total = 0;
    for (int v = n; v > 0; v--) {
        long long best = below[v];
        for (const auto& [u, w] : ending[v]) {
            long long path = 0;
            for (int i = enter[u]; i > 0; i &= i - 1) path += tree[i];
            best = std::max(best, w + below[v] + path);  // viz: offer
        }
        if (v > 1) {
            below[p[v]] = (int)(below[p[v]] + best);
            add(enter[v], below[v] - best);  // viz: keep
            add(enter[v] + size[v], best - below[v]);
        }
        total = best;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> p(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> p[i];
    vector<array<int, 3>> offers(m);
    for (auto& o : offers) cin >> o[0] >> o[1] >> o[2];
    cout << bestRoutes(n, p, offers) << '\n';
    return 0;
}
