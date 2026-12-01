#include <bits/stdc++.h>
using namespace std;

// x reaches 10^18, so it is long long (int stops at 2147483647).
long long digitSum(long long v) {
    long long s = 0;
    while (v > 0) {
        s += v % 10;
        v /= 10;
    }
    return s;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int j = 0; j < q; j++) {
        long long x;
        cin >> x;
        // The final digit keeps x mod 9: a 9 for a multiple of 9, a 0 only for 0.
        long long last = x == 0 ? 0 : 1 + (x - 1) % 9;
        long long y = x;
        int steps = 0;
        while (y >= 10) {
            y = digitSum(y);
            steps++;                                                           // viz: step
        }
        out += to_string(steps) + " " + to_string(last) + "\n";               // viz: answer
    }
    cout << out;
    return 0;
}
