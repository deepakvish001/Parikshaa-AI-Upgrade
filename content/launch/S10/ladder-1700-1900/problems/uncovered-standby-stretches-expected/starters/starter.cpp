#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;

long long power(long long b, long long e) {
    long long out = 1;
    for (; e; e >>= 1, b = b * b % M)
        if (e & 1) out = out * b % M;
    return out;
}

long long expectedStretches(int days, const vector<array<int, 3>>& pilots) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
