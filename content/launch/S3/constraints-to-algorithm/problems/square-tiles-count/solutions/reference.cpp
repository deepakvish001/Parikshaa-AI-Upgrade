#include <bits/stdc++.h>
using namespace std;

// The largest r with r * r <= n. sqrt on a double is only a guess:
// a double keeps 53 bits, so n above 2^53 is rounded before sqrt sees it.
// Then fix the guess with exact integer checks. r <= 10^9 + 1, so (r + 1) * (r + 1) fits in long long.
long long squareSizes(long long n) {
    long long r = (long long)sqrt((double)n);   // viz: guess
    while (r * r > n) {
        r--;                                    // viz: down
    }
    while ((r + 1) * (r + 1) <= n) {
        r++;
    }
    return r;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int i = 0; i < t; i++) {
        long long n;
        cin >> n;
        out += to_string(squareSizes(n));       // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
