#include <bits/stdc++.h>
using namespace std;

long long lampsOn(long long n, long long a, long long b, long long c) {
    long long ab = a / __gcd(a, b) * b;
    long long ac = a / __gcd(a, c) * c;
    long long abc = ab / __gcd(ab, c) * c;
    long long afterTwo = n / a - n / ab;  // viz: two
    long long third = n / c;              // viz: third
    long long both = n / ac - n / abc;
    return afterTwo + third - 2 * both;   // viz: total
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long n, a, b, c;
        cin >> n >> a >> b >> c;
        cout << lampsOn(n, a, b, c) << '\n';
    }
    return 0;
}
