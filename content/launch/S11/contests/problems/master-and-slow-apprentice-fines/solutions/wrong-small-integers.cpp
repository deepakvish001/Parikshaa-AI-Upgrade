#include <bits/stdc++.h>
using namespace std;

// Order i takes the master t[i] minutes and the apprentice k*t[i]; fine w[i] a minute.
long long smallestFine(int n, int k, const vector<int>& t, const vector<int>& w) {
    vector<int> order(n);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int a, int b) { return t[a] * w[b] < t[b] * w[a]; });
    const int big = INT_MAX / 2;
    vector<int> dp(1, 0);
    int total = 0;
    for (int i : order) {
        int need = t[i];
        long long fine = w[i];
        vector<int> nxt(total + need + 1, big);  // viz: start
        for (int x = 0; x <= total; x++) {
            if (dp[x] >= big) continue;
            nxt[x + need] = min(nxt[x + need], (int)(dp[x] + fine * (x + need)));
            nxt[x] = min(nxt[x], (int)(dp[x] + fine * k * (total - x + need)));
        }
        dp = nxt;
        total += need;  // viz: done
    }
    return *min_element(dp.begin(), dp.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> t(n), w(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> w[i];
    cout << smallestFine(n, k, t, w) << '\n';
    return 0;
}
