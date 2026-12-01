#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> p(n);   // p[0..n-1]: day d is p[d - 1]
    for (int i = 0; i < n; i++) cin >> p[i];
    vector<long long> pre(n + 1, 0);   // pre[i] = p[0] + ... + p[i - 1], the total of days 1..i
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + p[i];
    // A stretch of days j + 1 .. i has total pre[i] - pre[j], and it has at least k days when j <= i - k.
    long long low = pre[0];   // the smallest pre[j] over j = 0 .. i - k
    long long best = LLONG_MIN;
    for (int i = k; i <= n; i++) {
        low = std::min(low, pre[i - k]);
        best = std::max(best, pre[i] - low);   // viz: day
    }
    cout << best << '\n';
    return 0;
}
