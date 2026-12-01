#include <bits/stdc++.h>
using namespace std;

// Mistake: uses C++'s % on negative numbers as if it always gave 0..MOD - 1. When the grand
// total is negative, the remainder stays negative and the program prints it (like -8).
const long long MOD = 1000000007LL;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        long long k = (long long)(i + 1) * (n - i) % MOD;
        total = (total + x % MOD * k) % MOD;
    }
    cout << total << "\n";
    return 0;
}
