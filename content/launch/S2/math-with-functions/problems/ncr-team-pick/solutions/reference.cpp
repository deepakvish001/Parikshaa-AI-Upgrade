#include <bits/stdc++.h>
using namespace std;

// nCr without big factorials: multiply first, then divide, step by step.
long long nCr(int n, int r) {
    if (r > n - r) r = n - r;  // C(n, r) = C(n, n - r)
    long long c = 1;
    for (int i = 0; i < r; i++) {
        // After this line c is C(n, i + 1), always a whole number.
        c = c * (n - i) / (i + 1);  // viz: step
    }
    return c;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, r;
        cin >> n >> r;
        long long answer = nCr(n, r);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
