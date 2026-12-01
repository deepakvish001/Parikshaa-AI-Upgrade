#include <bits/stdc++.h>
using namespace std;

// Bug: correct but slow. It checks every house from 1 to n, digit by digit. With
// n = 10^9 that is 10^9 numbers in 1 test, and a test file has many such tests.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n;
        int a, b;
        cin >> n >> a >> b;
        long long count = 0;
        for (long long x = 1; x <= n; x++) {
            long long v = x;
            bool good = true;
            while (v > 0) {
                int d = v % 10;
                if (d != a && d != b) { good = false; break; }
                v /= 10;
            }
            if (good) count++;
        }
        out += to_string(count) + "\n";
    }
    cout << out;
    return 0;
}
