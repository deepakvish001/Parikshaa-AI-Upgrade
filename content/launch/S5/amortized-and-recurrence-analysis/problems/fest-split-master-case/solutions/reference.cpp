#include <bits/stdc++.h>
using namespace std;

// Return -1 if a < b^d, 0 if a == b^d, 1 if a > b^d, without ever building a number above a * b.
int compareWithPower(long long a, long long b, int d) {
    long long p = 1;
    for (int i = 0; i < d; i++) {
        // p * b > a exactly when p > a / b (integer division). Checking first avoids overflow.
        if (p > a / b) return -1;  // viz: over
        p *= b;  // viz: grow
    }
    int res = (p == a) ? 0 : (a > p ? 1 : -1);  // viz: decide
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long a, b;
        int d;
        cin >> a >> b >> d;
        int r = compareWithPower(a, b, d);
        out += (r < 0 ? "ROOT" : (r == 0 ? "EVEN" : "LEAVES"));
        out += '\n';
    }
    cout << out;
    return 0;
}
