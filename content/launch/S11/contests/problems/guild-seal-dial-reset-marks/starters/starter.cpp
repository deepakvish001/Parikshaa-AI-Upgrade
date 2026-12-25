#include <bits/stdc++.h>
using namespace std;

long long power(long long b, long long e, long long p) {
    long long r = 1 % p;
    for (; e > 0; e >>= 1, b = b * b % p)
        if (e & 1) r = r * b % p;
    return r;
}

// marks is a list of pairs {s, t}. Return the number after T nights.
long long dialAfter(long long p, long long a, long long x, long long T, const vector<pair<int, int>>& marks) {
    // TODO: your code here
    return x;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
