#include <bits/stdc++.h>
using namespace std;

// n can be 10^18, so it must be long long. An odd move is always followed by a halving,
// so a number below 2^60 needs at most 2 * 60 moves.
int countMoves(long long n) {
    int steps = 0;                // viz: start
    while (n > 1) {
        steps++;
        if (n % 2 == 0) {
            n /= 2;               // viz: halve
        } else {
            n -= 1;               // viz: step
        }
    }
    return steps;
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
        out += to_string(countMoves(n));   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
