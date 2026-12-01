#include <bits/stdc++.h>
using namespace std;

int digitSum(long long x) {
    int s = 0;
    while (x > 0) {
        s += x % 10;
        x /= 10;
    }
    return s;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<int, long long> best;   // digit sum -> largest value seen so far
    long long ans = -1;   // a pair can reach 4 * 10^9: needs 64 bits
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        int s = digitSum(x);
        // Check first: the best earlier coupon with the same digit sum is the best partner.
        auto it = best.find(s);
        if (it != best.end()) {
            ans = max(ans, it->second + x);   // viz: check
        }
        // Then keep x if it is the largest of its digit sum so far.
        best[s] = max(best[s], x);   // viz: keep
    }
    cout << ans << '\n';
    return 0;
}
