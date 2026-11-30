#include <bits/stdc++.h>
using namespace std;

// b^e % m for 0 <= b < m. Each call halves e, so the depth is about log2(e) + 2.
long long fastPow(long long b, long long e, long long m) {
    // Base case: b^0 = 1, and 1 % m makes it 0 when m = 1.
    if (e == 0) {
        return 1 % m;  // viz: base
    }
    // Leap of faith: half = b^(e / 2) % m. Compute it ONCE, then square it.
    long long half = fastPow(b, e / 2, m);
    // half < m <= 10^9, so half * half < 10^18 fits in long long.
    long long result = half * half % m;
    // If e is odd, e = 2 * (e / 2) + 1, so one more factor b is needed. b < m too.
    if (e % 2 == 1) result = result * b % m;
    return result;  // viz: back
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long b, e, m;
        cin >> b >> e >> m;
        // Reduce b first: b can be 10^18, and result * b would overflow 64 bits.
        b %= m;
        long long answer = fastPow(b, e, m);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
