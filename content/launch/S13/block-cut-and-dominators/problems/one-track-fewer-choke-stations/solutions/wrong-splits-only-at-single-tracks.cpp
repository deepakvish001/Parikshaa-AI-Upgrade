#include <bits/stdc++.h>
using namespace std;

struct Walk {
    vector<int> order, up, tin, low;
};

// depth-first walk without recursion
Walk walk(int n, const vector<pair<int, int>>& links, int root) {
    vector<vector<int>> near(n + 1);
    for (auto [a, b] : links) {
        near[a].push_back(b);
        near[b].push_back(a);
    }
    Walk r;
    r.up.assign(n + 1, 0);
    r.tin.assign(n + 1, 0);
    vector<int> pos(n + 1, 0), stk = {root};
    r.order.push_back(root);
    r.tin[root] = 1;
    while (!stk.empty()) {
        int v = stk.back();
        if (pos[v] == (int)near[v].size()) {
            stk.pop_back();
            continue;
        }
        int x = near[v][pos[v]++];
        if (r.tin[x]) continue;
        r.order.push_back(x);
        r.tin[x] = (int)r.order.size();
        r.up[x] = v;
        stk.push_back(x);
    }
    r.low = r.tin;
    for (int i = (int)r.order.size() - 1; i >= 0; i--) {
        int v = r.order[i];
        for (int x : near[v]) r.low[v] = min(r.low[v], r.tin[x]);
        if (r.up[v]) r.low[r.up[v]] = min(r.low[r.up[v]], r.low[v]);
    }
    return r;
}

// w[1..n] are the loads, links holds the tracks. Return the smallest risk.
long long leastRisk(int n, const vector<int>& w, const vector<pair<int, int>>& links) {
    Walk t = walk(n, links, 1);
    vector<int> block(n + 1, 0), parts(n + 1, 1);
    parts[1] = 0;
    for (int i = 1; i < n; i++) {
        int v = t.order[i], p = t.up[v];
        if (t.low[v] >= t.tin[p]) {
            block[v] = v;
            parts[p]++;
        } else {
            block[v] = block[p];
        }
    }
    vector<int> onRing(n + 1, 0), members(n + 1, 0);
    for (int v = 1; v <= n; v++) members[block[v]]++;
    fill(parts.begin(), parts.end(), 0);
    for (int i = 1; i < n; i++) {
        int v = t.order[i], p = t.up[v];
        if (members[block[v]] == 1) {
            parts[v]++;
            parts[p]++;
        } else {
            onRing[v] = onRing[p] = 1;
        }
    }
    for (int v = 1; v <= n; v++) parts[v] += onRing[v];
    long long total = 0, best = 0;
    for (int v = 1; v <= n; v++)
        if (parts[v] >= 2) total += w[v];
    vector<long long> first(n + 1, 0), second(n + 1, 0), inside(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) {
        int v = t.order[i], b = block[v], p = t.up[v];
        long long healed = parts[v] == 2 ? w[v] : 0;
        best = max(best, healed + first[v] + second[v]);
        if (i == 0) break;
        long long arm = healed + first[v];
        best = max(best, inside[b] + arm);
        inside[b] = max(inside[b], arm);  // viz: arm
        if (b == v) {
            if (inside[b] > first[p]) {
                second[p] = first[p];
                first[p] = inside[b];
            } else {
                second[p] = max(second[p], inside[b]);
            }
        }
    }
    return total - best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> w(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> w[i];
    vector<pair<int, int>> links(m);
    for (auto& [a, b] : links) cin >> a >> b;
    cout << leastRisk(n, w, links) << '\n';
    return 0;
}
