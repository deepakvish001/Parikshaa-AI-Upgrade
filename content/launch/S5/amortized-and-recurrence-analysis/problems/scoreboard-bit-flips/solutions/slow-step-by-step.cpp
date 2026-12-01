#include <bits/stdc++.h>
using namespace std;

// Slow idea: do every increment and count the trailing 1-bits plus one. Correct, but b - a can be
// 10^18 increments.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        long long flips = 0;
        for (long long x = a; x < b; x++) {
            flips += __builtin_ctzll(~(unsigned long long)x) + 1;
        }
        cout << flips << '\n';
    }
    return 0;
}
