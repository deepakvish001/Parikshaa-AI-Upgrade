#include <bits/stdc++.h>
using namespace std;

long long markTotal(long long n, long long m) {
    const long long mod = 1000000007LL;
    long long total = 0;
    for (long long d = m; d <= n;) {
        long long q = n / d;
        long long last = n / q;
        long long a = d + last, b = last - d + 1;
        if (a % 2 == 0) a /= 2; else b /= 2;
        long long block = (a % mod) * (b % mod) % mod;
        total = (total + block * (q % mod)) % mod; // viz: block
        d = last + 1;
    }
    return total;
}

int main() {
    long long n, m;
    cin >> n >> m;
    cout << markTotal(n, m) << "\n";
}
