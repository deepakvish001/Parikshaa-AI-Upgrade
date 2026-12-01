#include <bits/stdc++.h>
using namespace std;

// Bug: "a double holds numbers up to 10^308, so it cannot overflow". True, but a double
// keeps only 53 bits of precision. Near 4 * 10^18 two neighbouring doubles are 512 apart,
// so a * b = L + 1 and L round to the same double and compare as equal.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long L;
    cin >> n >> L;
    string out;
    int yes = 0;
    for (int i = 1; i <= n; i++) {
        long long a, b;
        cin >> a >> b;
        double p = (double)a * (double)b;
        if (p <= (double)L) {
            yes++;
            out += "YES\n";
        } else {
            out += "NO\n";
        }
    }
    out += to_string(yes) + "\n";
    cout << out;
    return 0;
}
