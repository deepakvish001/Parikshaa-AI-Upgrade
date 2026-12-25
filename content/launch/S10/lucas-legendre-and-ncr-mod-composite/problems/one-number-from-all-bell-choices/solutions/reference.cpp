#include <bits/stdc++.h>
using namespace std;

// Return {E, remainder of M modulo p^e}.
pair<long long, long long> productRow(long long n, long long p, int e) {
    long long q = 1;
    for (int i = 0; i < e; i++) q *= p;
    long long phi = q - q / p;
    long long total = 0;
    for (long long power = p; power <= n; power *= p) total += (n / power) * (power - 1 - n % power);
    long long result = 1;
    long long step = 2 % phi, shift = (phi - (n + 1) % phi) % phi;
    for (long long limit = n; limit > 0; limit /= p) {
        for (long long r = 1; r < q && r <= limit; r++) {
            if (r % p == 0) continue;
            long long terms = (limit - r) / q + 1;
            long long c = terms % (2 * phi);
            long long numbers = c * r + q * (c * (c - 1) / 2);
            long long times = (step * (numbers % phi) + shift * c) % phi;
            for (long long base = r; times > 0; times >>= 1, base = base * base % q)
                if (times & 1) result = result * base % q;
        }
        step = step * p % phi;  // viz: level
    }
    return {total, result % q};
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n, p;
        int e;
        cin >> n >> p >> e;
        auto [power, rest] = productRow(n, p, e);
        cout << power << ' ' << rest << '\n';
    }
    return 0;
}
