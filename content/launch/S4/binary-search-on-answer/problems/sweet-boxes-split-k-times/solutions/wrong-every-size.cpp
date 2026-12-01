#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every largest size x = 1, 2, 3, ... and counts the splits for each
// until they fit in k. That is O(answer * n): with 10^5 boxes and an answer near 10^6 it is
// about 10^11 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    for (long long x = 1;; x++) {
        long long need = 0;
        for (long long s : a) need += (s - 1) / x;
        if (need <= k) {
            cout << x << '\n';
            return 0;
        }
    }
}
