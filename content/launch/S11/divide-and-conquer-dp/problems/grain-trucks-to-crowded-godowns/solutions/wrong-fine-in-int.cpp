#include <bits/stdc++.h>
using namespace std;

void fillRow(const vector<long long>& base, const vector<long long>& load, const vector<long long>& cart, long long room, vector<long long>& fresh, int lo, int hi, int first, int last) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2, pick = first;
    long long best = LLONG_MAX;
    for (int p = first; p <= min(mid, last); p++) {
        long long over = max(0LL, load[mid] - load[p] - room);
        int fine = (int)over * (int)over;
        long long value = base[p] + fine;
        if (value < best) best = value, pick = p;
    }
    fresh[mid] = best + cart[mid];  // viz: mid
    fillRow(base, load, cart, room, fresh, lo, mid - 1, first, pick);
    fillRow(base, load, cart, room, fresh, mid + 1, hi, pick, last);
}

// farms x[0..n-1], w[0..n-1]; godowns g[0..m-1], c[0..m-1]. Return the smallest total cost.
long long leastCost(int n, int m, const vector<long long>& x, const vector<long long>& w, const vector<long long>& g, const vector<long long>& c) {
    vector<long long> load(n + 1, 0), cart(n + 1, 0), base(n + 1), dp(n + 1, 1000000000000000000LL), fresh(n + 1);
    for (int i = 0; i < n; i++) load[i + 1] = load[i] + w[i];
    dp[0] = 0;
    for (int k = 0; k < m; k++) {
        for (int i = 0; i < n; i++) cart[i + 1] = cart[i] + w[i] * llabs(x[i] - g[k]);
        for (int p = 0; p <= n; p++) base[p] = dp[p] - cart[p];
        fillRow(base, load, cart, c[k], fresh, 0, n, 0, n);
        dp = fresh;
    }
    return dp[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> x(n), w(n), g(m), c(m);
    for (int i = 0; i < n; i++) cin >> x[i] >> w[i];
    for (int i = 0; i < m; i++) cin >> g[i] >> c[i];
    cout << leastCost(n, m, x, w, g, c) << '\n';
    return 0;
}
