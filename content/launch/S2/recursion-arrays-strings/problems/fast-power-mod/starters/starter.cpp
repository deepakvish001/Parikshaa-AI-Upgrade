#include <bits/stdc++.h>
using namespace std;

// Return b^e % m for 0 <= b < m by fast power (recursion, no loop).
// Base case: e == 0. Recursive case: half = fastPow(b, e / 2, m) ONCE, square it,
// and multiply by b once more if e is odd. Take % m after every product.
long long fastPow(long long b, long long e, long long m) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long b, e, m;
        cin >> b >> e >> m;
        // TODO: b can be up to 10^18. Reduce it mod m here, before the call.
        out += to_string(fastPow(b, e, m));
        out += '\n';
    }
    cout << out;
    return 0;
}
