#include <bits/stdc++.h>
using namespace std;

using Table = array<long long, 11>;

// the best split of k engines between two parts, for every k
Table joinTables(const Table& x, const Table& y, int engines) {
    Table z;
    for (int k = 0; k <= engines; k++) {
        z[k] = LLONG_MAX;
        for (int i = 0; i <= k; i++) z[k] = min(z[k], x[i] + y[k - i]);
    }
    return z;
}

// s[1..n] are the strengths, road[i] < i is joined to i for i = 2..n. Return the least loss.
long long leastLoss(int n, int engines, const vector<long long>& s, const vector<int>& road) {
    vector<int> order;
    for (int i = 2; i <= n; i++) order.push_back(i);
    sort(order.begin(), order.end(), [&](int x, int y) { return s[x] < s[y]; });
    vector<vector<int>> kids(n + 1);
    for (int i : order) kids[road[i]].push_back(i);
    Table zero;
    zero.fill(0);
    vector<Table> first(n + 1, zero), either(n + 1, zero);
    Table after = zero, up = zero;
    for (int v = n; v >= 1; v--) {
        long long above = v > 1 ? s[road[v]] : 0;
        int d = kids[v].size();
        vector<Table> right(d + 1, zero);
        for (int i = d - 1; i >= 0; i--) right[i] = joinTables(right[i + 1], first[kids[v][i]], engines);
        Table left = zero;
        for (int k = 0; k <= engines; k++) after[k] = right[0][k], up[k] = right[0][k] + above;
        for (int i = 1; i <= d; i++) {
            int c = kids[v][i - 1];
            left = joinTables(left, either[c], engines);
            Table both = joinTables(left, right[i], engines);
            for (int k = 0; k <= engines && i == d; k++) {
                after[k] = min(after[k], both[k] + s[c]);
                up[k] = min(up[k], both[k] + max(s[c], above));
            }
        }
        for (int k = 0; k <= engines; k++) {
            after[k] += s[v];
            up[k] += s[v];
            if (k > 0) after[k] = min(after[k], left[k - 1]), up[k] = min(up[k], left[k - 1]);
        }
        for (int k = 0; k <= engines; k++) first[v][k] = up[k], either[v][k] = min(up[k], after[k]);  // viz: fort
    }
    return after[engines];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, engines;
    cin >> n >> engines;
    vector<long long> s(n + 1, 0);
    vector<int> road(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> s[i];
    for (int i = 2; i <= n; i++) cin >> road[i];
    cout << leastLoss(n, engines, s, road) << '\n';
    return 0;
}
