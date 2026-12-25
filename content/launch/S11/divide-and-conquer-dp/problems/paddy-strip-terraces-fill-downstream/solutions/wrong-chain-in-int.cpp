#include <bits/stdc++.h>
using namespace std;

struct Strip {
    vector<long long> h, reach, ground, dp, fresh;
    vector<vector<int>> table;

    long long soil(int p, int end) {
        int level = __lg(end - p);
        int a = table[level][p], b = table[level][end - (1 << level)];
        int top = h[a] >= h[b] ? a : b;
        return reach[p] - reach[top] + h[top] * (end - top) - (ground[end] - ground[p]);
    }

    void solve(int lo, int hi, int first, int last) {
        if (lo > hi) return;
        int mid = (lo + hi) / 2, pick = first;
        long long best = LLONG_MAX;
        for (int p = first; p <= min(mid - 1, last); p++) {
            long long value = dp[p] + soil(p, mid);
            if (value < best) best = value, pick = p;
        }
        fresh[mid] = best;  // viz: mid
        solve(lo, mid - 1, first, pick);
        solve(mid + 1, hi, pick, last);
    }
};

// h[0..n-1]. Return the smallest total soil with exactly k sections.
long long leastSoil(int n, int k, const vector<long long>& h) {
    Strip s;
    s.h = h;
    s.reach.assign(n + 1, 0);
    s.ground.assign(n + 1, 0);
    vector<int> stack;
    for (int i = n - 1; i >= 0; i--) {
        while (!stack.empty() && h[stack.back()] < h[i]) stack.pop_back();
        int nxt = stack.empty() ? n : stack.back();
        s.reach[i] = (int)h[i] * (nxt - i) + s.reach[nxt];
        stack.push_back(i);
    }
    for (int i = 0; i < n; i++) s.ground[i + 1] = s.ground[i] + h[i];
    s.table.push_back(vector<int>(n));
    for (int i = 0; i < n; i++) s.table[0][i] = i;
    for (int width = 1; 2 * width <= n; width *= 2) {
        vector<int> row(n - 2 * width + 1);
        for (int i = 0; i < (int)row.size(); i++) {
            int a = s.table.back()[i], b = s.table.back()[i + width];
            row[i] = h[a] >= h[b] ? a : b;
        }
        s.table.push_back(row);
    }
    s.dp.assign(n + 1, 1000000000000000000LL);
    s.dp[0] = 0;
    for (int layer = 1; layer <= k; layer++) {
        s.fresh.assign(n + 1, 1000000000000000000LL);
        s.solve(layer, n, layer - 1, n - 1);
        s.dp = s.fresh;
    }
    return s.dp[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    cout << leastSoil(n, k, h) << '\n';
    return 0;
}
