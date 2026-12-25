#include <bits/stdc++.h>
using namespace std;

// p[i] is the pay of slot i, k is the largest meter value allowed. Return the most money.
long long bestEarning(const vector<long long>& p, int k) {
    k = min(k, (int)p.size());
    const long long low = LLONG_MIN / 4;
    vector<long long> best(k + 1, low), now(k + 1, low);
    best[0] = 0;
    for (long long pay : p) {
        now.assign(k + 1, low);
        for (int t = 0; t <= k; t++) {
            if (t >= 2 || t == 0) now[max(0, t - 2)] = max(now[max(0, t - 2)], best[t]);
            if (t < k) now[t + 1] = max(now[t + 1], best[t] + pay);
        }
        best.swap(now);  // viz: slot
    }
    return *max_element(best.begin(), best.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> p(n);
    for (auto& v : p) cin >> v;
    cout << bestEarning(p, k) << '\n';
    return 0;
}
