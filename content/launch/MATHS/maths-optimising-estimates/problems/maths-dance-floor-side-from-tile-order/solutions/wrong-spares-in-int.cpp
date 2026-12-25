#include <bits/stdc++.h>
using namespace std;

long long wholeRoot(long long v) {
    long long r = (long long)sqrtl((long double)v);
    while (r * r > v) r--;
    while ((r + 1) * (r + 1) <= v) r++;
    return r;
}

long long floorSide(long long n, long long k) {
    int top = 9 * (int)to_string(wholeRoot(n)).size();
    for (int s = top; s >= 1; s--) {
        long long rest = n - (int)k * s;
        long long x = rest > 0 ? wholeRoot(rest) : 0;  // viz: guess
        if (x > 0 && x * x == rest) {
            int digits = 0;
            for (long long v = x; v > 0; v /= 10) digits += v % 10;
            if (digits == s) return x;
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n, k;
        cin >> n >> k;
        cout << floorSide(n, k) << '\n';
    }
    return 0;
}
