#include <bits/stdc++.h>
using namespace std;

// Return a / b cut toward zero, with no * / or % .
int fullShares(int a, int b) {
    long long left = a, part = b;
    if (left < 0) left = -left;
    if (part < 0) part = -part;
    long long q = 0;
    for (int s = 31; s >= 0; s--) {
        if ((left >> s) >= part) {
            left -= part << s;
            q |= 1LL << s;  // viz: take
        }
    }
    if ((a < 0) != (b < 0)) q = -q;
    if (q > 2147483647LL) q = 2147483647LL;
    return (int)q;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int a, b;
        cin >> a >> b;
        cout << fullShares(a, b) << '\n';
    }
    return 0;
}
