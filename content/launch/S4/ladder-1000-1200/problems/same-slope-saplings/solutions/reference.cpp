#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // Saplings i < j are on one slope when a[j] - a[i] == j - i, that is a[i] - i == a[j] - j.
    // The key a[i] - i can be below 0, and the number of pairs passes 2^31 - 1, so long long.
    map<long long, long long> seen;
    long long ans = 0;
    for (int i = 1; i <= n; i++) {
        long long h;
        cin >> h;
        long long key = h - i;
        auto it = seen.find(key);
        long long before = (it == seen.end()) ? 0 : it->second;
        ans += before;
        seen[key] = before + 1;  // viz: see
    }
    cout << ans << "\n";
    return 0;
}
