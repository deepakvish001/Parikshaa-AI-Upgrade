#include <bits/stdc++.h>
using namespace std;

// Return 'A' or 'B': who serves the next point at the score a : b.
char serverNext(long long k, long long m, long long a, long long b) {
    long long points = a + b;
    long long moves = (a >= m && b >= m) ? 2 * m / k + points - 2 * m : points / k;
    return moves % 2 == 0 ? 'A' : 'B';  // viz: score
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long k, m, a, b;
        cin >> k >> m >> a >> b;
        cout << serverNext(k, m, a, b) << '\n';
    }
    return 0;
}
