#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long CAP = 1000000000LL;
    int t;
    cin >> t;
    string out;
    for (int c = 1; c <= t; c++) {
        long long n, s;
        cin >> n >> s;  // viz: case
        // The smallest total uses 1..n; the largest uses the n numbers just below the cap.
        // n(n+1)/2 reaches 5 * 10^9 and n * CAP reaches 10^14: both need 64 bits.
        long long low = n * (n + 1) / 2;
        long long high = n * CAP - n * (n - 1) / 2;
        if (s < low || s > high) {
            out += "-1\n";  // viz: none
            continue;
        }
        // Start from 1..n and push the extra into the top tickets: ticket i may grow up to
        // CAP - (n - i), so the tickets stay different and in increasing order.
        vector<long long> a(n + 1);
        for (int i = 1; i <= n; i++) a[i] = i;
        long long extra = s - low;
        for (long long i = n; extra > 0; i--) {
            long long add = min(extra, CAP - (n - i) - a[i]);
            a[i] += add;
            extra -= add;  // viz: raise
        }
        for (int i = 1; i <= n; i++) {
            out += to_string(a[i]);
            out += (i == n ? '\n' : ' ');
        }
    }
    cout << out;
    return 0;
}
