#include <bits/stdc++.h>
using namespace std;

using ll = long long;

// cost[i][j] is 0 for sacks. Return the smallest total cost.
ll lanternCost(int n, int m, const vector<vector<int>>& cost) {
    const ll far = 1000000000000000000LL;
    int size = 1;
    for (int j = 0; j < m; j++) size *= 3;
    // plain, bright, owed: the current row has nothing yet, a lantern, an open promise
    vector<ll> plain(size, far), bright(size, far), owed(size, far);
    plain[0] = 0;
    for (int i = 0; i < n; i++) {
        int step = 1;
        for (int j = 0; j < m; j++) {
            ll price = cost[i][j];  // viz: cell
            for (int x = 0; x < size; x++) {
                if (x / step % 3 != 0) continue;
                int y = x + step, z = y + step;
                ll a = plain[x], b = plain[y], c = plain[z], d = bright[x], e = bright[y], f = bright[z];
                if (price > 0) {
                    ll g = owed[x], h = owed[y], k = owed[z];
                    ll hang = min({a, b, c, d, e, f, g, h, k}) + price;
                    plain[x] = far;
                    plain[z] = min(c, a);
                    owed[x] = min(g, a);
                    bright[y] = min(e, hang);
                } else {
                    plain[x] = min({a, b, d, e});
                    plain[y] = plain[z] = far;
                    bright[x] = bright[y] = bright[z] = far;
                    owed[x] = owed[y] = owed[z] = far;
                }
            }
            step *= 3;
        }
        for (int x = 0; x < size; x++) {
            plain[x] = min(plain[x], bright[x]);
            bright[x] = owed[x] = far;
        }
    }
    ll best = far;
    for (int x = 0; x < size; x++) {
        int rest = x;
        while (rest > 0 && rest % 3 != 2) rest /= 3;
        if (rest == 0) best = min(best, plain[x]);
    }
    return (int)best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> cost(n, vector<int>(m));
    for (auto& row : cost)
        for (int& x : row) cin >> x;
    cout << lanternCost(n, m, cost) << '\n';
    return 0;
}
