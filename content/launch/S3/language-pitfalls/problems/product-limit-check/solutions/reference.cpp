#include <bits/stdc++.h>
using namespace std;

// a and b are read straight into long long, so a * b is computed in 64 bits.
// |a * b| <= 4 * 10^18 < 9.22 * 10^18, so the product always fits, and the
// comparison with L is exact: no double anywhere.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long L;
    cin >> n >> L;
    string out;
    out.reserve(4 * n + 16);
    int yes = 0;
    for (int i = 1; i <= n; i++) {
        long long a, b;
        cin >> a >> b;
        long long p = a * b;
        const char* ans = (p <= L) ? "YES" : "NO";
        if (p <= L) yes++;
        out += ans;
        out += '\n';                                                           // viz: check
    }
    out += to_string(yes) + "\n";                                              // viz: count
    cout << out;
    return 0;
}
