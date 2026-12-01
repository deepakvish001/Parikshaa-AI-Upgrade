#include <bits/stdc++.h>
using namespace std;

// Bug: uses pre % k as the key. In C++ a negative prefix gives a negative remainder (-1 % 3 is -1),
// so prefixes -1 and 2, which differ by 3, land in different boxes and their stretch is missed.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    unordered_map<long long, long long> cnt;
    cnt[0] = 1;
    long long pre = 0, ans = 0;
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        pre += x;
        long long rem = pre % k;
        ans += cnt[rem];
        cnt[rem]++;
    }
    cout << ans << "\n";
    return 0;
}
