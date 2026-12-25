#include <bits/stdc++.h>
using namespace std;

// Count the minutes 1..t in which exactly one bell rings.
long long aloneMinutes(long long a, long long b, long long t) {
    long long x = a, y = b;
    while (y != 0) {
        long long r = x % y;  // viz: step
        x = y;
        y = r;
    }
    long long common = a / x * b;
    return t / a + t / b - 2 * (t / common);
}

int main() {
    long long a, b, t;
    cin >> a >> b >> t;
    cout << aloneMinutes(a, b, t) << '\n';
    return 0;
}
