#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long mx = *max_element(a.begin(), a.end());
    long long total = 0;
    // Bit b adds val = 2^b for every pair with 1 value that has the bit and 1 that does not:
    // ones * zeros such pairs. Bits above the largest value are 0 everywhere and add nothing.
    for (int b = 0; (mx >> b) > 0; b++) {
        long long val = 1LL << b;
        long long ones = 0;
        for (long long x : a) ones += (x >> b) & 1;
        long long zeros = n - ones;
        long long part = ones * zeros * val;
        total += part;   // viz: bit
    }
    cout << total << '\n';
    return 0;
}
