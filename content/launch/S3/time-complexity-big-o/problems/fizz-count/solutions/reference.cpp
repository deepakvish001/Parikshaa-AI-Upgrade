#include <bits/stdc++.h>
using namespace std;

// Inclusion-exclusion: multiples of 3, plus multiples of 5, minus the multiples of 15 counted twice.
// n is up to 10^18, so it must be long long; the answer is smaller than n, so it fits too.
long long countMarked(long long n) {
    long long threes = n / 3;      // viz: threes
    long long fives = n / 5;       // viz: fives
    long long both = n / 15;       // viz: both
    return threes + fives - both;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int q = 0; q < t; q++) {
        long long n;
        cin >> n;
        out += to_string(countMarked(n));   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
