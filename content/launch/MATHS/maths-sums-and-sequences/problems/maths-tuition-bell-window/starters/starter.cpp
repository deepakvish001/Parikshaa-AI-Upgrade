#include <bits/stdc++.h>
using namespace std;

// how many rings happen at minutes <= x
long long ringsUpTo(long long s, long long k, long long x) {
    if (x < s) return 0;
    return (x - s) / k + 1;
}

// the bell rings at s, s+k, s+2k, ... Return the rings in [low, high].
long long countBells(long long s, long long k, long long low, long long high) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
