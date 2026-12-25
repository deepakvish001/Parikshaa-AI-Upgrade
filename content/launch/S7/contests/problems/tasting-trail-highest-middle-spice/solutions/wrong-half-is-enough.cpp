#include <bits/stdc++.h>
using namespace std;

// s[i] is the spice of counter i (1-based); lanes holds pairs {u, v} with u < v.
// Return the largest middle spice over trails from 1 to n, or -1.
int bestMiddle(int n, const vector<int>& s, const vector<pair<int, int>>& lanes) {
    vector<vector<int>> into(n + 1);
    for (auto [u, v] : lanes) into[v].push_back(u);
    vector<int> levels(s.begin() + 1, s.end());
    sort(levels.begin(), levels.end());
    const int far = -1000000000;
    vector<int> total(n + 1, far);
    auto solve = [&](int x) {
        total[1] = s[1] >= x ? 1 : -1;
        for (int v = 2; v <= n; v++) {
            int best = far;
            for (int u : into[v]) best = max(best, total[u]);
            total[v] = best > far ? best + (s[v] >= x ? 1 : -1) : far;  // viz: reach
        }
        return total[n];
    };
    if (solve(1) == far) return -1;
    int low = 0, high = n - 1;
    while (low < high) {
        int mid = (low + high + 1) / 2;
        if (solve(levels[mid]) >= 0) low = mid;  // viz: ask
        else high = mid - 1;
    }
    return levels[low];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> s(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> s[i];
    vector<pair<int, int>> lanes(m);
    for (auto& [u, v] : lanes) cin >> u >> v;
    cout << bestMiddle(n, s, lanes) << '\n';
    return 0;
}
