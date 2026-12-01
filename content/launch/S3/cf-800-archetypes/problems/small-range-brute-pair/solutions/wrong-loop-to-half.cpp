#include <bits/stdc++.h>
using namespace std;

// Bug: correct but slow. It does not use the "sides at most 100" limit to cut the search:
// a runs from 1 to p / 2. With p near 10^9 that is 5 * 10^8 steps for 1 test, and the
// anti tests have 10^4 such tests.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long x, p;
        cin >> x >> p;
        string ans = "-1";
        if (p % 2 == 0) {
            long long q = p / 2;
            for (long long a = 1; a < q; a++) {
                long long b = q - a;
                if (a <= b && b <= 100 && a * b == x) {
                    ans = to_string(a) + " " + to_string(b);
                    break;
                }
            }
        }
        out += ans + "\n";
    }
    cout << out;
    return 0;
}
