#include <bits/stdc++.h>
using namespace std;

// pair j is animals a[j] and b[j] (0-based). Return {ways, smallest difference}.
pair<int, int> splitWays(const vector<int>& w, const vector<int>& a, const vector<int>& b) {
    int n = w.size();
    vector<int> reach = w, order(n);
    for (size_t j = 0; j < a.size(); j++) {
        reach[a[j]] = std::max(reach[a[j]], w[b[j]]);
        reach[b[j]] = std::max(reach[b[j]], w[a[j]]);
    }
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return w[x] < w[y]; });
    int ways = 0, best = -1, top = 0;
    for (int k = 0; k + 1 < n; k++) {
        top = std::max(top, reach[order[k]]);
        bool good = w[order[k + 1]] >= top;  // viz: cut
        if (good) {
            ways++;
            int diff = abs(2 * (k + 1) - n);
            if (best < 0 || diff < best) best = diff;
        }
    }
    return {ways, best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> w(n), a(m), b(m);
    for (int& x : w) cin >> x;
    for (int j = 0; j < m; j++) {
        cin >> a[j] >> b[j];
        a[j]--;
        b[j]--;
    }
    auto [ways, best] = splitWays(w, a, b);
    cout << ways << ' ' << best << '\n';
    return 0;
}
