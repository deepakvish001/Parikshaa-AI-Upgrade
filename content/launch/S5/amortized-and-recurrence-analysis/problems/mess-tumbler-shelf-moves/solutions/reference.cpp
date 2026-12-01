#include <bits/stdc++.h>
using namespace std;

long long totalMoves(long long n, long long c, long long k) {
    // The first shelf has c slots. If n tumblers fit, nobody is ever moved.
    if (n <= c) return 0;  // viz: fits
    // A shelf change happens for every capacity c, c + k, c + 2k, ... that is at most n - 1.
    long long m = (n - 1 - c) / k + 1;  // viz: count
    // Moves: c + (c + k) + ... + (c + (m - 1)k). k * m * (m - 1) stays below about 10^18.
    long long moves = m * c + k * m * (m - 1) / 2;  // viz: total
    return moves;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n, c, k;
        cin >> n >> c >> k;
        out += to_string(totalMoves(n, c, k));
        out += '\n';
    }
    cout << out;
    return 0;
}
