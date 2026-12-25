#include <bits/stdc++.h>
using namespace std;

static long long grundyOf(long long x) {
    while (x & 1) x >>= 1;
    return x >> 1;
}
// Return the number of winning first moves.
long long winningMoves(const vector<long long>& a) {
    long long total = 0;
    for (long long x : a) total ^= grundyOf(x);
    long long wins = 0;
    for (long long x : a) {
        long long step = 2 * (grundyOf(x) ^ total) + 1;
        long long low = x - x / 2 + 1;
        while (step < low) step *= 2;
        wins += step <= x;  // viz: dimmer
    }
    return wins;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << winningMoves(a) << '\n';
    return 0;
}
