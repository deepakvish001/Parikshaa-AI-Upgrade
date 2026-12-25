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

// links[i] is a road with camera number c[i]. Return {pairs, sum of codes}.
pair<long long, long long> clearTrips(int n, const vector<pair<int, int>>& links, const vector<int>& c) {
    Walk t = walk(n, links, 1);
    int m = (int)links.size();
    vector<int> above(n + 1, 0), code(n + 1, 0), block(n + 1, 0), group(n + 1, 0), spoilt(n + 1, 0);
    for (int i = 0; i < m; i++) {
        auto [a, b] = links[i];
        if (t.up[a] == b) above[a] = c[i];
        else if (t.up[b] == a) above[b] = c[i];
    }
    for (int i = 1; i < n; i++) {
        int v = t.order[i], p = t.up[v];
        code[v] = code[p] ^ above[v];
        block[v] = t.low[v] >= t.tin[p] ? v : block[p];
    }
    vector<int> members(n + 1, 0), ring(n + 1, 0);
    for (int v = 1; v <= n; v++) members[block[v]]++;
    spoilt.assign(2 * n + 2, 0);
    for (int i = 1; i < n; i++) {
        int v = t.order[i], p = t.up[v];
        bool bridge = members[block[v]] == 1;
        ring[v] = bridge ? n + v : ring[p];
        block[v] = bridge ? v : ring[p];
    }
    for (int i = 0; i < m; i++) {
        auto [a, b] = links[i];
        if (t.tin[a] < t.tin[b]) swap(a, b);
        if (code[a] ^ code[b] ^ c[i]) spoilt[block[a]] = 1;
    }
    vector<long long> size(n + 1, 0);
    group[1] = 1;
    size[1] = 1;
    for (int i = 1; i < n; i++) {
        int v = t.order[i];
        group[v] = spoilt[block[v]] ? v : group[t.up[v]];  // viz: group
        size[group[v]]++;
    }
    long long pairs = 0, total = 0;
    for (long long s : size) pairs += s * (s - 1) / 2;
    for (int bit = 0; bit < 20; bit++) {
        vector<long long> ones(n + 1, 0);
        for (int v = 1; v <= n; v++) ones[group[v]] += code[v] >> bit & 1;
        for (int g = 1; g <= n; g++) total += (ones[g] * (size[g] - ones[g])) << bit;
    }
    return {pairs, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> links(m);
    vector<int> c(m);
    for (int i = 0; i < m; i++) cin >> links[i].first >> links[i].second >> c[i];
    auto [pairs, total] = clearTrips(n, links, c);
    cout << pairs << ' ' << total << '\n';
    return 0;
}
