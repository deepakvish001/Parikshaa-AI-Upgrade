#include <bits/stdc++.h>
using namespace std;

struct Half {
    int w, a, b;  // worth of the two caves, kind of the nearer one, kind of the last one
};

vector<vector<Half>> keepHalves(int n, const vector<int>& kind, const vector<int>& worth, const vector<vector<int>>& near) {
    // last[a]: the best five neighbours of a, of five different kinds
    vector<vector<int>> last(n + 1);
    vector<int> order(n);
    iota(order.begin(), order.end(), 1);
    sort(order.begin(), order.end(), [&](int i, int j) { return worth[i] > worth[j]; });
    for (int b : order)
        for (int a : near[b]) {
            if (last[a].size() == 5 || kind[a] == kind[b]) continue;
            bool fresh = true;
            for (int x : last[a]) fresh = fresh && kind[x] != kind[b];
            if (fresh) last[a].push_back(b);
        }
    vector<vector<Half>> halves(n + 1);
    vector<Half> options;
    for (int u = 1; u <= n; u++) {
        options.clear();
        for (int a : near[u])
            if (kind[a] != kind[u])
                for (int b : last[a])
                    if (kind[b] != kind[u]) options.push_back({worth[a] + worth[b], kind[a], kind[b]});
        sort(options.begin(), options.end(), [](const Half& p, const Half& q) { return p.w > q.w; });
        vector<Half>& kept = halves[u];
        for (const Half& h : options) {
            int withA = 0, withB = 0;
            bool same = false;
            for (const Half& k : kept) {
                bool a = k.a == h.a || k.b == h.a, b = k.a == h.b || k.b == h.b;
                withA += a;
                withB += b;
                same = same || (a && b);
            }
            if (same || withA == 4 || withB == 4) continue;
            kept.push_back(h);
            if (kept.size() == 13) break;
        }
    }
    return halves;
}

int join(const vector<Half>& first, const vector<Half>& second, int ku, int kv, int two, int best) {
    // improve best with two halves that fit; two is the worth of the middle caves
    if (ku == kv || second.empty()) return best;
    for (const Half& p : first) {
        if (two + p.w + second[0].w <= best) break;
        if (p.a == kv || p.b == kv) continue;
        for (const Half& q : second) {
            if (two + p.w + q.w <= best) break;
            if (q.a == ku || q.b == ku || q.a == p.a || q.a == p.b || q.b == p.a || q.b == p.b) continue;
            best = two + p.w + q.w;
            break;
        }
    }
    return best;
}

// kind[i] and worth[i] for i = 1..n, tunnels are pairs of caves. Return the best total or -1.
int bestTour(int n, const vector<int>& kind, const vector<int>& worth, const vector<pair<int, int>>& tunnels) {
    vector<vector<int>> near(n + 1);
    for (auto [u, v] : tunnels) {
        near[u].push_back(v);
        near[v].push_back(u);
    }
    vector<vector<Half>> halves = keepHalves(n, kind, worth, near);
    int best = -1;
    for (auto [u, v] : tunnels) {
        best = join(halves[u], halves[v], kind[u], kind[v], worth[u] + worth[v], best);  // viz: middle
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> kind(n + 1), worth(n + 1);
    for (int i = 1; i <= n; i++) cin >> kind[i];
    for (int i = 1; i <= n; i++) cin >> worth[i];
    vector<pair<int, int>> tunnels(m);
    for (auto& [u, v] : tunnels) cin >> u >> v;
    cout << bestTour(n, kind, worth, tunnels) << '\n';
    return 0;
}
