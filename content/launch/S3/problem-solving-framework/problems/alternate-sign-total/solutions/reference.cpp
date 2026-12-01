#include <bits/stdc++.h>
using namespace std;

// Moves 1 - 2 = -1, 3 - 4 = -1, ...: every pair of moves goes 1 metre west.
// n is up to 10^18, so everything is long long.
long long position(long long n) {
    long long pairs = n / 2;           // viz: pairs
    long long pos;
    if (n % 2 == 0) {
        pos = -pairs;                  // viz: even
    } else {
        pos = -pairs + n;              // viz: odd
    }
    return pos;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int i = 0; i < t; i++) {
        long long n;
        cin >> n;                          // viz: read
        out += to_string(position(n));     // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
