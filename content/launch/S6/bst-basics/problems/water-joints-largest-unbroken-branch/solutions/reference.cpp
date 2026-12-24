#include <bits/stdc++.h>
using namespace std;

// Return {size, top node}.
pair<int, int> tidyBranch(int n, const vector<int>& val, const vector<int>& left, const vector<int>& right) {
    vector<int> order = {1};
    for (size_t i = 0; i < order.size(); i++) {
        int u = order[i];
        if (left[u]) order.push_back(left[u]);
        if (right[u]) order.push_back(right[u]);
    }
    vector<char> good(n + 1, 1);
    vector<int> sz(n + 1, 0), low = val, high = val;
    int best = 0, top = 0;
    for (int i = n - 1; i >= 0; i--) {
        int u = order[i], l = left[u], r = right[u];
        if (l) {
            good[u] = good[l] && high[l] < val[u];
            low[u] = std::min(low[u], low[l]);
            high[u] = std::max(high[u], high[l]);
        }
        if (r) {
            good[u] = good[u] && good[r] && low[r] > val[u];
            low[u] = std::min(low[u], low[r]);
            high[u] = std::max(high[u], high[r]);
        }
        sz[u] = 1 + sz[l] + sz[r];
        if (good[u] && high[u] - low[u] + 1 == sz[u]) {  // viz: joint
            if (sz[u] > best || (sz[u] == best && u < top)) {
                best = sz[u];
                top = u;
            }
        }
    }
    return {best, top};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> val(n + 1, 0), left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> val[i] >> left[i] >> right[i];
    auto [best, top] = tidyBranch(n, val, left, right);
    cout << best << ' ' << top << '\n';
    return 0;
}
