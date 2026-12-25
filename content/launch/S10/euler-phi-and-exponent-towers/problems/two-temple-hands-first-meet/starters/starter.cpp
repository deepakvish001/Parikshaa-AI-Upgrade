#include <bits/stdc++.h>
using namespace std;

static long long mulMod(long long x, long long y, long long mod) {
    return (long long)((__int128)x * y % mod);
}
static long long powMod(long long b, long long e, long long mod) {
    long long r = 1 % mod;
    b %= mod;
    while (e > 0) {
        if (e & 1) r = mulMod(r, b, mod);
        b = mulMod(b, b, mod);
        e >>= 1;
    }
    return r;
}
static vector<pair<long long, int>> primePowers(long long n) {
    vector<pair<long long, int>> found;
    for (long long p = 2; p * p <= n; p += (p == 2 ? 1 : 2)) {
        if (n % p) continue;
        int e = 0;
        while (n % p == 0) n /= p, e++;
        found.push_back({p, e});
    }
    if (n > 1) found.push_back({n, 1});
    return found;
}

long long firstMeet(long long m, long long a, long long b) {
    // TODO: your code here
    return -1;
}

int main() {
    // read the input, solve, print
    return 0;
}
