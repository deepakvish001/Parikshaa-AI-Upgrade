#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n + 1, 0);   // a[1..n]; a[0] is not a day
    for (int i = 1; i <= n; i++) cin >> a[i];
    // cnt[m] = how many earlier prefixes pre[0..i-1] have remainder m; pre[0] = 0 has remainder 0
    unordered_map<long long, long long> cnt;
    cnt.reserve(2 * n + 2);
    cnt[0] = 1;
    long long pre = 0, ans = 0;
    for (int i = 1; i <= n; i++) {
        pre += a[i];
        long long rem = ((pre % k) + k) % k;   // C++ % can be negative: shift it into 0..k-1
        long long c = cnt[rem];
        ans += c;   // viz: count
        cnt[rem] = c + 1;
    }
    cout << ans << "\n";
    return 0;
}
