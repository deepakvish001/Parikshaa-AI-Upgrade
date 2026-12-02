#include <bits/stdc++.h>
using namespace std;

// The right one-pass idea, but with the default std::hash<long long>, which is the identity.
// Codes and partners k - a[i] that are all multiples of the bucket count share 1 bucket.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    unordered_map<long long, int> cnt;
    long long ans = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        auto it = cnt.find(k - x);
        if (it != cnt.end()) ans += it->second;
        cnt[x]++;
    }
    cout << ans << '\n';
    return 0;
}
