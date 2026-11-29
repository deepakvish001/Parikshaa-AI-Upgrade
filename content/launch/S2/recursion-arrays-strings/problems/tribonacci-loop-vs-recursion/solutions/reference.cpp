#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

long long tribMod(int n) {
    // The first three values are given: T(0) = 0, T(1) = 1, T(2) = 1.
    if (n < 3) {
        return (n == 0) ? 0 : 1;  // viz: small
    }
    // Keep only the last three values: a = T(i - 3), b = T(i - 2), c = T(i - 1).
    long long a = 0, b = 1, c = 1;
    for (int i = 3; i <= n; i++) {
        long long nxt = (a + b + c) % MOD;  // viz: step
        // Slide the window one place: the oldest value is no longer needed.
        a = b;
        b = c;
        c = nxt;
    }
    return c;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        long long answer = tribMod(n);
        out += to_string(answer) + "\n";  // viz: print
    }
    cout << out;
    return 0;
}
