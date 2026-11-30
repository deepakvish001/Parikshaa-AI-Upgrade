#include <bits/stdc++.h>
using namespace std;

// Two numbers have an even sum exactly when they have the same parity.
// The answer can be about 2 * 10^10, so the counts and the answer are long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long even = 0, odd = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (x % 2 == 0) {
            even++;                // viz: even
        } else {
            odd++;                 // viz: odd
        }
    }
    long long pairs = even * (even - 1) / 2 + odd * (odd - 1) / 2;
    string out = to_string(pairs);   // viz: count
    out += '\n';
    cout << out;
    return 0;
}
