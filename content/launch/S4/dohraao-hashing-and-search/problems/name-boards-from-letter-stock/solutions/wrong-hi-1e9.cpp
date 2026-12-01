#include <bits/stdc++.h>
using namespace std;

// Bug: searches the number of boards only up to 10^9, a bound copied from other problems.
// With 10^12 pieces of a letter the answer can be about 10^12, far above it.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string name;
    cin >> name;
    vector<long long> have(26), need(26, 0);
    for (auto &x : have) cin >> x;
    long long w;
    cin >> w;
    for (char ch : name) need[ch - 'a']++;
    long long lo = 0, hi = 1000000000LL, ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long shortBy = 0;
        for (int c = 0; c < 26; c++)
            if (need[c] * mid > have[c]) shortBy += need[c] * mid - have[c];
        if (shortBy <= w) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    cout << ans << '\n';
    return 0;
}
