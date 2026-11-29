#include <bits/stdc++.h>
using namespace std;

// n * n reaches 10^18, so every count is long long. n itself is read as long long too,
// otherwise n * n would be computed in 32 bits before it is stored.
long long countRuns(char c, long long n) {
    long long runs = 0;
    if (c == 'A') {
        runs = n;                          // viz: shape-a
    } else if (c == 'B') {
        runs = n * n;                      // viz: shape-b
    } else if (c == 'C') {
        for (long long i = 1; i <= n; i *= 2) {
            runs++;                        // viz: double
        }
    } else {
        runs = n * (n + 1) / 2;            // viz: shape-d
    }
    return runs;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int q = 0; q < t; q++) {
        char c;
        long long n;
        cin >> c >> n;
        out += to_string(countRuns(c, n));   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
