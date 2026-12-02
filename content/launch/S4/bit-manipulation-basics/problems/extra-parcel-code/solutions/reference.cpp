#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // Codes are up to 10^18 < 2^60, so they fit in long long, and so does any XOR of them.
    // x ^ x = 0 and x ^ 0 = x: every code in both lists cancels, the extra code is left.
    long long acc = 0;
    for (int k = 0; k < n; k++) {
        long long v;
        cin >> v;
        acc ^= v;  // viz: a
    }
    for (int k = 0; k <= n; k++) {
        long long v;
        cin >> v;
        acc ^= v;  // viz: b
    }
    cout << acc << "\n";
    return 0;
}
