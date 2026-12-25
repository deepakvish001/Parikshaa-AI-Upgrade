#include <bits/stdc++.h>
using namespace std;

// order is the tokens as they arrive. Return one answer per pair (a[j], b[j]).
vector<int> threadSteps(int n, const vector<int>& order, const vector<int>& a, const vector<int>& b) {
    vector<int> place(1000001, -1);
    for (int i = 0; i < n; i++) place[order[i]] = i;
    vector<int> before(n, -1), after(n, -1);
    int last = -1;
    for (int token = 1; token <= 1000000; token++) {
        int i = place[token];
        if (i < 0) continue;
        before[i] = last;
        if (last >= 0) after[last] = i;
        last = i;
    }
    vector<vector<int>> up(16, vector<int>(n, 0));
    for (int i = n - 1; i > 0; i--) {
        int low = before[i], high = after[i];
        up[0][i] = max(low, high);
        if (low >= 0) after[low] = high;
        if (high >= 0) before[high] = low;
    }
    vector<int> depth(n, 0);
    for (int i = 1; i < n; i++) depth[i] = depth[up[0][i]] + 1;  // viz: pin
    for (int level = 1; level < 16; level++)
        for (int i = 0; i < n; i++) up[level][i] = up[level - 1][up[level - 1][i]];
    vector<int> result;
    for (size_t j = 0; j < a.size(); j++) {
        int u = place[a[j]], v = place[b[j]];
        int total = depth[u] + depth[v];
        if (depth[u] < depth[v]) swap(u, v);
        int gap = depth[u] - depth[v];
        for (int level = 0; level < 16; level++)
            if (gap >> level & 1) u = up[level][u];
        if (u != v) {
            for (int level = 15; level >= 0; level--)
                if (up[level][u] != up[level][v]) {
                    u = up[level][u];
                    v = up[level][v];
                }
            u = up[0][u];
        }
        result.push_back(total - 2 * depth[u]);  // viz: ask
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> order(n), a(q), b(q);
    for (int& token : order) cin >> token;
    for (int j = 0; j < q; j++) cin >> a[j] >> b[j];
    for (int steps : threadSteps(n, order, a, b)) cout << steps << '\n';
    return 0;
}
