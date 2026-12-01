#include <bits/stdc++.h>
using namespace std;

// Give 1, 2, ..., n-1 and put the rest on the last winner. Possible exactly when
// s >= 1 + 2 + ... + n = n(n+1)/2. n(n+1)/2 reaches 5 * 10^9 and s reaches 10^18: long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n, s;
        cin >> n >> s;
        long long need = n * (n + 1) / 2;                                      // viz: need
        if (s < need) {
            out += "-1\n";
        } else {
            for (long long v = 1; v < n; v++) {
                out += to_string(v);
                out += ' ';
            }
            out += to_string(s - (need - n));
            out += '\n';
        }                                                                      // viz: answer
    }
    cout << out;
    return 0;
}
