#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

// A 2 x 2 matrix with every entry in 0..MOD - 1.
struct Mat {
    long long a[2][2];
};

// x * y mod MOD. Each entry is a sum of 2 products of numbers below MOD: below 2 * MOD^2 < 2.1 * 10^18.
Mat mul(const Mat& x, const Mat& y) {
    Mat z;
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2; j++)
            z.a[i][j] = (x.a[i][0] * y.a[0][j] + x.a[i][1] * y.a[1][j]) % MOD;
    return z;
}

// F(n) mod MOD is the top-right entry of B^n, where B = [[1, 1], [1, 0]].
long long fib(long long n) {
    Mat r = {{{1, 0}, {0, 1}}};   // R = the identity matrix
    Mat b = {{{1, 1}, {1, 0}}};   // B = [[1, 1], [1, 0]]
    while (n > 0) {
        if (n & 1) r = mul(r, b);   // this bit of n is 1: R = R * B
        b = mul(b, b);   // viz: square
        n >>= 1;
    }
    return r.a[0][1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long x;
        cin >> x;
        long long ans = fib(x);   // viz: ans
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
