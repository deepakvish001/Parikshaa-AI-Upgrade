#include <bits/stdc++.h>
using namespace std;

vector<int> countGroups(int n, const vector<pair<int, int>>& belts, const vector<vector<int>>& queries) {
    int m = belts.size();
    vector<int> head(n + 1, -1), link(2 * m), to(2 * m);
    for (int i = 0; i < m; i++) {
        auto [u, v] = belts[i];
        to[2 * i] = v;
        link[2 * i] = head[u];
        head[u] = 2 * i;
        to[2 * i + 1] = u;
        link[2 * i + 1] = head[v];
        head[v] = 2 * i + 1;
    }
    vector<int> above(n + 1, -1), order = {1};
    vector<char> seen(n + 1, 0), inTree(m, 0);
    seen[1] = 1;
    for (size_t at = 0; at < order.size(); at++) {
        int u = order[at];
        for (int e = head[u]; e >= 0; e = link[e]) {
            int v = to[e];
            if (seen[v]) continue;
            seen[v] = 1;
            above[v] = e / 2;
            inTree[e / 2] = 1;
            order.push_back(v);
        }
    }
    mt19937_64 rng(chrono::steady_clock::now().time_since_epoch().count());
    vector<uint64_t> label(m, 0), here(n + 1, 0);
    for (int i = 0; i < m; i++) {
        if (inTree[i]) continue;
        label[i] = rng();
        here[belts[i].first] ^= label[i];
        here[belts[i].second] ^= label[i];
    }
    for (int at = (int)order.size() - 1; at > 0; at--) {
        int u = order[at], i = above[u];
        label[i] = here[u];
        here[belts[i].first + belts[i].second - u] ^= here[u];
    }
    vector<int> answers;
    for (auto& stopped : queries) {
        vector<uint64_t> basis;
        for (int belt : stopped) {
            uint64_t value = label[belt - 1];
            for (uint64_t other : basis) value = min(value, value ^ other);
            if (value) basis.push_back(value);
        }
        answers.push_back(1 + stopped.size() - basis.size());  // viz: day
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> belts(m);
    for (auto& [u, v] : belts) cin >> u >> v;
    vector<vector<int>> queries(q);
    for (auto& s : queries) {
        int k;
        cin >> k;
        s.resize(k);
        for (int& b : s) cin >> b;
    }
    for (int a : countGroups(n, belts, queries)) cout << a << '\n';
    return 0;
}
