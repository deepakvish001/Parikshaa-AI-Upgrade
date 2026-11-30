#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

long long treeCost(long long a, long long b, int c, long long n) {
    // Base case: a task of size 0 costs nothing and splits no further.
    if (n == 0) return 0;  // viz: base
    // Work at this level: n^c modulo MOD. Reduce n first: (n % MOD)^2 < 1.0e18 fits in long long.
    long long r = n % MOD;
    long long here = 1;
    for (int i = 0; i < c; i++) here = here * r % MOD;
    // Leap of faith: all a children have the same size n / b, so one call gives the cost of each.
    long long rest = treeCost(a, b, c, n / b);
    long long total = (here + a * rest) % MOD;  // viz: combine
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long a, b, n;
        int c;
        cin >> a >> b >> c >> n;
        out += to_string(treeCost(a, b, c, n));
        out += '\n';
    }
    cout << out;
    return 0;
}
