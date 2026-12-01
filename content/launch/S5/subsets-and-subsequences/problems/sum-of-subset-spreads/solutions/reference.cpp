#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

long long spreadSum(vector<long long> a) {
    int n = a.size();
    // After sorting, the max of a subset is its item with the largest index, the min the smallest.
    sort(a.begin(), a.end());  // viz: sort
    // pow2[j] = 2^j mod MOD, built by doubling.
    vector<long long> pow2(n, 1);
    for (int j = 1; j < n; j++) pow2[j] = pow2[j - 1] * 2 % MOD;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long x = a[i];
        // x is the max in 2^i subsets and the min in 2^(n - 1 - i) subsets.
        long long up = pow2[i];
        long long down = pow2[n - 1 - i];
        // up - down can be negative, and % in C++ keeps the sign: add MOD to make it 0..MOD-1.
        long long diff = ((up - down) % MOD + MOD) % MOD;
        total = (total + x % MOD * diff) % MOD;  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << spreadSum(a) << '\n';
    return 0;
}
