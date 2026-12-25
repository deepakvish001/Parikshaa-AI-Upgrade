#include <bits/stdc++.h>
using namespace std;

static bool enough(const vector<vector<pair<int, int>>>& ferry, int level, int k) {
    int n = ferry.size() - 1;
    vector<int> rides(n + 1, -1), order{1};
    rides[1] = 0;
    for (size_t head = 0; head < order.size(); head++) {
        int x = order[head];
        for (auto [y, c] : ferry[x])
            if (c <= level && rides[y] < 0) {
                rides[y] = rides[x] + 1;
                order.push_back(y);
            }
    }
    return rides[n] >= 0 && rides[n] <= k;  // viz: check
}

// Return the smallest pass level that reaches n within k rides, or -1.
int cheapestPass(int n, const vector<int>& u, const vector<int>& v, const vector<int>& w, int k) {
    if (n == 1) return 0;
    vector<vector<pair<int, int>>> ferry(n + 1);
    for (size_t i = 0; i < u.size(); i++) {
        ferry[u[i]].push_back({v[i], w[i]});
        ferry[v[i]].push_back({u[i], w[i]});
    }
    vector<int> levels = w;
    sort(levels.begin(), levels.end());
    levels.erase(unique(levels.begin(), levels.end()), levels.end());
    if (levels.empty() || !enough(ferry, levels.back(), k)) return -1;
    int low = 0, high = levels.size() - 1;
    while (low < high) {
        int mid = (low + high) / 2;  // viz: try
        if (enough(ferry, levels[mid], k)) high = mid;
        else low = mid + 1;
    }
    return levels[low];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> u(m), v(m), w(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i] >> w[i];
    cout << cheapestPass(n, u, v, w, k) << '\n';
    return 0;
}
