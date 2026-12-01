#include <bits/stdc++.h>
using namespace std;

// Correct check, but it tries x = 0, 1, 2, ... one by one instead of a binary search.
// When the answer is near 10^9 that is up to 10^9 checks of n sacks each.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    for (long long x = 0;; x++) {
        long long carry = 0;
        for (int i = n - 1; i >= 1; i--) {
            long long v = a[i] + carry;
            carry = v > x ? v - x : 0;
        }
        if (a[0] + carry <= x) {
            cout << x << '\n';
            return 0;
        }
    }
}
