#include <bits/stdc++.h>
using namespace std;

// x[0..n-1] are the positions. Return the total power modulo 1000000007.
long long totalPower(int n, vector<long long> x) {
    const long long mod = 1000000007;
    sort(x.begin(), x.end());
    long long w0 = 0, w1 = 0, w2 = 0, t0 = 0, t1 = 0, t2 = 0, total = 0;
    for (long long v : x) {
        long long square = v * v % mod;
        long long here = (square * t0 % mod - 2 * v % mod * t1 % mod + t2 + mod) % mod;
        total = (total + here) % mod;  // viz: add
        t0 = (2 * t0 + w0 + 2) % mod;
        t1 = (2 * t1 + w1 + 2 * v) % mod;
        t2 = (2 * t2 + w2 + 2 * square) % mod;
        w0 = (2 * w0 + 1) % mod;
        w1 = (2 * w1 + v) % mod;
        w2 = (2 * w2 + square) % mod;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n);
    for (auto& v : x) cin >> v;
    cout << totalPower(n, x) << '\n';
    return 0;
}
