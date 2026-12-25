#include <bits/stdc++.h>
using namespace std;

long long shareWays(const vector<long long>& c) {
    const long long MOD = 1000000007LL;
    long long every = 1, one = 1;
    for (long long x : c) {
        every = every * ((x + 1) * (x + 2) % MOD / 2) % MOD;  // viz: kind
        one = one * ((x + 1) % MOD) % MOD;
    }
    return ((every - 2 * one + 1) % MOD + MOD) % MOD;
}

int main() {
    int n;
    cin >> n;
    vector<long long> c(n);
    for (auto& x : c) cin >> x;
    cout << shareWays(c) << '\n';
    return 0;
}
