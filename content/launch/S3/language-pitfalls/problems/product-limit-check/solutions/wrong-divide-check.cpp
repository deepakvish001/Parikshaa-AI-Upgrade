#include <bits/stdc++.h>
using namespace std;

// Bug: "never multiply, divide instead": test a <= L / b. That is only the same as
// a * b <= L when b > 0 and L / b rounds down. Here b can be negative (dividing an
// inequality by a negative number flips it) and C++ rounds L / b towards 0, which is
// up, not down, when L / b is negative.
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
        bool ok;
        if (b == 0) ok = (0 <= L);
        else ok = (a <= L / b);
        if (ok) {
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
