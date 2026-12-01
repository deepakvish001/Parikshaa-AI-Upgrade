#include <bits/stdc++.h>
using namespace std;

// Everything right except the loop bound: "2 * a^3 < x" stops 1 step short and
// never tries a = b, so x = 2 * a^3 (like 2, 16 or 2000) gets 0 instead of 1.
long long icbrt(long long y) {
    long long b = llround(cbrt((double)y));
    while (b > 0 && b * b * b > y) b--;
    while ((b + 1) * (b + 1) * (b + 1) <= y) b++;
    return b;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long x;
        cin >> x;
        int count = 0;
        for (long long a = 1; 2 * a * a * a < x; a++) {
            long long rest = x - a * a * a;
            long long b = icbrt(rest);
            if (b * b * b == rest) count++;
        }
        cout << count << "\n";
    }
    return 0;
}
