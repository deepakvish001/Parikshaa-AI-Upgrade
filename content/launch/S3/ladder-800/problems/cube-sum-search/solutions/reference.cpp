#include <bits/stdc++.h>
using namespace std;

// The exact integer cube root of y: cbrt gives a double that can be a tiny bit
// below the true root, so round it and then correct it with integer checks.
long long icbrt(long long y) {
    long long b = llround(cbrt((double)y));
    while (b > 0 && b * b * b > y) b--;
    while ((b + 1) * (b + 1) * (b + 1) <= y) b++;
    return b;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long x;
        cin >> x;
        int count = 0;
        // a <= b means 2 * a^3 <= x: "<=", not "<", or the pair a = b is lost.
        for (long long a = 1; 2 * a * a * a <= x; a++) {
            long long rest = x - a * a * a;
            long long b = icbrt(rest);
            if (b * b * b == rest) count++;                                    // viz: found
        }
        out += to_string(count) + "\n";                                        // viz: answer
    }
    cout << out;
    return 0;
}
