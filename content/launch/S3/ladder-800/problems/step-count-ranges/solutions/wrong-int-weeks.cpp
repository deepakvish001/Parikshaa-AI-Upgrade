#include <bits/stdc++.h>
using namespace std;

// WRONG: keeps the number of full weeks in an int. For x > 7 * 2147483647
// (about 1.5 * 10^10) x / 7 no longer fits and wraps before it is multiplied.
long long pre[8], week;

long long upto(long long x) {
    int weeks = x / 7;
    return weeks * week + pre[x % 7];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    for (int j = 0; j < 7; j++) {
        long long a;
        cin >> a;
        pre[j + 1] = pre[j] + a;
    }
    week = pre[7];
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long l, r;
        cin >> l >> r;
        out += to_string(upto(r) - upto(l - 1)) + "\n";
    }
    cout << out;
    return 0;
}
