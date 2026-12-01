#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353LL;

int frames = 0;

// Wrong: the plain recursion b^e = b * b^(e - 1). It is correct, but it is e + 1 calls
// deep. For e = 10^18 the stack overflows long before the base case (it crashes).
long long power(long long b, long long e) {
    frames++;
    if (e == 0) return 1;
    return b * power(b, e - 1) % MOD;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long b, e;
        cin >> b >> e;
        b %= MOD;
        frames = 0;
        long long value = power(b, e);
        cout << value << " " << frames << "\n";
    }
    return 0;
}
