#include <bits/stdc++.h>
using namespace std;

long long inverseOf(long long a, long long m) {
    long long old = a % m, cur = m, x = 1, y = 0;
    while (cur) {
        long long q = old / cur, r = old - q * cur, z = x - q * y;
        old = cur, cur = r, x = y, y = z;
    }
    return ((x % m) + m) % m;
}

// Return the earliest handover minute, or -1.
long long firstHandover(long long s, long long a, long long t, long long b, long long d) {
    // TODO: your code here
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
