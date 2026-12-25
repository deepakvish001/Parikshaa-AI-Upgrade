#include <bits/stdc++.h>
using namespace std;

long long testRounds(long long n, long long c) {
    long long pairs = n * (n - 1) / 2;  // viz: pairs
    if (pairs == 0) return 0;
    long long atOnce = min(c, (n + 1) / 2);
    long long rounds = (pairs + atOnce - 1) / atOnce;  // viz: rounds
    return rounds;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n, c;
        cin >> n >> c;
        cout << testRounds(n, c) << '\n';
    }
    return 0;
}
