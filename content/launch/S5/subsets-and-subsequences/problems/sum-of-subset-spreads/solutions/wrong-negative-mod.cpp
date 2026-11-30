#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// Wrong: adds up the "max" shares and the "min" shares separately, each modulo MOD, and prints
// (asMax - asMin) % MOD. Both are already reduced, so asMin can be the bigger one, and % in C++
// keeps the sign of the left side: a negative number is printed.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    sort(a.begin(), a.end());
    vector<long long> pow2(n, 1);
    for (int j = 1; j < n; j++) pow2[j] = pow2[j - 1] * 2 % MOD;
    long long asMax = 0, asMin = 0;
    for (int i = 0; i < n; i++) {
        asMax = (asMax + a[i] * pow2[i]) % MOD;
        asMin = (asMin + a[i] * pow2[n - 1 - i]) % MOD;
    }
    cout << (asMax - asMin) % MOD << '\n';
    return 0;
}
