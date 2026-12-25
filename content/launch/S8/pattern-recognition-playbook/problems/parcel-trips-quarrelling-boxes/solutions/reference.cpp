#include <bits/stdc++.h>
using namespace std;

int fewestTrips(int W, const vector<int>& w, const vector<int>& x, const vector<int>& y) {
    int n = w.size();
    vector<int> hate(n, 0);
    for (size_t i = 0; i < x.size(); i++) {
        hate[x[i] - 1] |= 1 << (y[i] - 1);
        hate[y[i] - 1] |= 1 << (x[i] - 1);
    }
    int size = 1 << n;
    vector<long long> total(size, 0);
    vector<char> good(size, 1);
    for (int mask = 1; mask < size; mask++) {
        int i = __builtin_ctz(mask), rest = mask & (mask - 1);
        total[mask] = total[rest] + w[i];
        good[mask] = good[rest] && !(hate[i] & rest) && total[mask] <= W;
    }
    vector<int> best(size, 0);
    for (int mask = 1; mask < size; mask++) {
        int low = mask & -mask, others = mask ^ low, trips = n;
        for (int sub = others;; sub = (sub - 1) & others) {
            if (good[sub | low]) trips = min(trips, best[others ^ sub] + 1);
            if (sub == 0) break;
        }
        best[mask] = trips;  // viz: set
    }
    return best[size - 1];
}

int main() {
    int n, W, k;
    cin >> n >> W >> k;
    vector<int> w(n), x(k), y(k);
    for (int& v : w) cin >> v;
    for (int i = 0; i < k; i++) cin >> x[i] >> y[i];
    cout << fewestTrips(W, w, x, y) << '\n';
    return 0;
}
