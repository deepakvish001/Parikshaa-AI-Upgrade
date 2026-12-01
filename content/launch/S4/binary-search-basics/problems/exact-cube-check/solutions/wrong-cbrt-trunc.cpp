#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int k = 0; k < q; k++) {
        long long x;
        cin >> x;
        // Mistake: cbrt on a double often lands just below the true root, for example
        // 14.999999999999998 for 3375 = 15^3, and the cast to long long cuts it down to 14.
        long long r = (long long)cbrt((double)x);
        if (r * r * r == x) out += to_string(r);
        else out += "NO";
        out += '\n';
    }
    cout << out;
    return 0;
}
