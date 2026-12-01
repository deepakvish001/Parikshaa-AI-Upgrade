#include <bits/stdc++.h>
using namespace std;

// Slow idea: walk shelf by shelf. Correct, but with k = 1 and n = 10^9 it walks about 10^9 shelves
// for one line, and there can be 10^4 lines.
long long totalMoves(long long n, long long c, long long k) {
    long long cap = c, moves = 0;
    while (cap < n) {
        moves += cap;
        cap += k;
    }
    return moves;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n, c, k;
        cin >> n >> c >> k;
        cout << totalMoves(n, c, k) << '\n';
    }
    return 0;
}
