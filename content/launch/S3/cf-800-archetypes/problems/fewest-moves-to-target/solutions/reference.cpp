#include <bits/stdc++.h>
using namespace std;

// a and b fit in an int, but b - a can reach 4 * 10^9: keep everything in long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int i = 1; i <= t; i++) {
        long long a, b;
        cin >> a >> b;
        long long d = b - a;                                                   // viz: gap
        long long ans;
        if (d == 0) ans = 0;
        else if (d > 0) ans = (d % 2 != 0) ? 1 : 2;
        else if (d % 2 == 0) ans = -d / 2;
        else ans = 1 + (-d + 1) / 2;
        out += to_string(ans);                                                 // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
