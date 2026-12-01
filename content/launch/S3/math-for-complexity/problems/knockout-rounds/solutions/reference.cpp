#include <bits/stdc++.h>
using namespace std;

// Each round, n players become ceil(n / 2) = (n + 1) / 2: the winners plus the bye.
// Integer work only, so there is no rounding near 2^60.
int roundsNeeded(long long n) {
    int rounds = 0;               // viz: start
    while (n > 1) {
        n = (n + 1) / 2;          // viz: round
        rounds++;
    }
    return rounds;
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
        // Every match sends exactly 1 player home, so there are n - 1 matches.
        out += to_string(roundsNeeded(n)) + " " + to_string(n - 1);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
