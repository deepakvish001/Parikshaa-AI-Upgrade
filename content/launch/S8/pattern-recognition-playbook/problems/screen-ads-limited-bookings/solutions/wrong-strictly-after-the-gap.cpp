#include <bits/stdc++.h>
using namespace std;

long long bestPay(int g, int k, const vector<int>& l, const vector<int>& r, const vector<int>& p) {
    int n = l.size();
    vector<array<int, 3>> ads(n);
    for (int i = 0; i < n; i++) ads[i] = {r[i], l[i], p[i]};
    sort(ads.begin(), ads.end());
    vector<int> ends(n), before(n);
    for (int i = 0; i < n; i++) ends[i] = ads[i][0];
    for (int i = 0; i < n; i++) before[i] = lower_bound(ends.begin(), ends.end(), ads[i][1] - g) - ends.begin();
    vector<long long> row(n + 1, 0), now(n + 1, 0);
    for (int used = 0; used < min(k, n); used++) {
        for (int i = 0; i < n; i++) {
            long long take = row[before[i]] + ads[i][2];
            now[i + 1] = max(now[i], take);  // viz: ad
        }
        row = now;
    }
    return row[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, g;
    cin >> n >> k >> g;
    vector<int> l(n), r(n), p(n);
    for (int i = 0; i < n; i++) cin >> l[i] >> r[i] >> p[i];
    cout << bestPay(g, k, l, r, p) << '\n';
    return 0;
}
