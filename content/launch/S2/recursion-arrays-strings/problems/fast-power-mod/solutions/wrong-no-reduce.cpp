#include <bits/stdc++.h>
using namespace std;

// Wrong: b is not reduced mod m first. half stays below m, but for an odd e the code
// computes result * b with b up to 10^18: about 10^27, far beyond 64 bits. Signed overflow
// is undefined behaviour in C++, and in practice the answers come out wrong.
long long fastPow(long long b, long long e, long long m) {
    if (e == 0) return 1 % m;
    long long half = fastPow(b, e / 2, m);
    long long result = half * half % m;
    if (e % 2 == 1) result = result * b % m;
    return result;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long b, e, m;
        cin >> b >> e >> m;
        cout << fastPow(b, e, m) << '\n';
    }
    return 0;
}
