#include <bits/stdc++.h>
using namespace std;

struct Node { long long s = 0, lo = 0, hi = 0, fall = 0; };
static Node join(const Node& a, const Node& b) {
    return {a.s + b.s, min(a.lo, a.s + b.lo), max(a.hi, a.s + b.hi), max({a.fall, b.fall, a.hi - a.s - b.lo})};
}

// Each query is {1, i, w, 0} or {2, u, v, s}. Return the answers of type 2.
vector<long long> sendSignals(int n, long long C, const vector<int>& parent, const vector<long long>& w, const vector<array<long long, 4>>& queries) {
    vector<int> depth(n + 1, 0), sz(n + 1, 1), heavy(n + 1, 0), head(n + 1, 0), pos(n + 1, 0);
    for (int i = 2; i <= n; i++) depth[i] = depth[parent[i]] + 1;
    for (int i = n; i > 1; i--) {
        int p = parent[i];
        sz[p] += sz[i];
        if (heavy[p] == 0 || sz[i] > sz[heavy[p]]) heavy[p] = i;
    }
    int at = 0;
    for (int i = 1; i <= n; i++) {
        if (i != 1 && heavy[parent[i]] == i) continue;
        for (int v = i; v; v = heavy[v]) {
            head[v] = i;
            pos[v] = at++;
        }
    }
    int P = 1;
    while (P < n) P *= 2;
    vector<Node> fwd(2 * P), back(2 * P);
    auto leaf = [](long long x) { return Node{x, min(0LL, x), max(0LL, x), max(0LL, -x)}; };
    auto pull = [&](int k) {
        fwd[k] = join(fwd[2 * k], fwd[2 * k + 1]);
        back[k] = join(back[2 * k + 1], back[2 * k]);
    };
    for (int i = 2; i <= n; i++) fwd[P + pos[i]] = back[P + pos[i]] = leaf(w[i]);
    for (int k = P - 1; k > 0; k--) pull(k);
    auto pieces = [&](int l, int r) {
        vector<int> left, right;
        for (l += P, r += P + 1; l < r; l >>= 1, r >>= 1) {
            if (l & 1) left.push_back(l++);
            if (r & 1) right.push_back(--r);
        }
        left.insert(left.end(), right.rbegin(), right.rend());
        return left;
    };
    vector<long long> answers;
    for (const auto& query : queries) {
        if (query[0] == 1) {
            int k = P + pos[query[1]];
            fwd[k] = back[k] = leaf(query[2]);
            for (k /= 2; k; k /= 2) fwd[k] = join(fwd[2 * k], fwd[2 * k + 1]);
            continue;
        }
        int u = query[1], v = query[2];
        long long x = query[3];
        auto apply = [&](const Node& t) {
            if (x < 0) return;
            if (x + t.lo < 0 || t.fall > C) x = -1;
            else x = min(x + t.s, C + t.s - t.hi);  // viz: piece
        };
        auto upward = [&](int l, int r) {
            vector<int> ks = pieces(l, r);
            for (int j = (int)ks.size() - 1; j >= 0; j--) apply(back[ks[j]]);
        };
        vector<pair<int, int>> later;
        while (head[u] != head[v]) {
            if (depth[head[u]] >= depth[head[v]]) {
                upward(pos[head[u]], pos[u]);
                u = parent[head[u]];
            } else {
                later.push_back({pos[head[v]], pos[v]});
                v = parent[head[v]];
            }
        }
        if (pos[u] > pos[v]) upward(pos[v] + 1, pos[u]);
        else if (pos[v] > pos[u]) later.push_back({pos[u] + 1, pos[v]});
        for (int j = (int)later.size() - 1; j >= 0; j--)
            for (int k : pieces(later[j].first, later[j].second)) apply(fwd[k]);
        answers.push_back(x);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long C;
    cin >> n >> q >> C;
    vector<int> parent(n + 1, 0);
    vector<long long> w(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 2; i <= n; i++) cin >> w[i];
    vector<array<long long, 4>> queries(q);
    for (auto& query : queries) {
        cin >> query[0] >> query[1] >> query[2];
        query[3] = 0;
        if (query[0] == 2) cin >> query[3];
    }
    for (long long answer : sendSignals(n, C, parent, w, queries)) cout << answer << '\n';
    return 0;
}
