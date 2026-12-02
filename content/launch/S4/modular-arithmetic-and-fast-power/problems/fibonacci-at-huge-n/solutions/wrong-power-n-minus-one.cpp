#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

struct Mat {
    long long a[2][2];
};

Mat mul(const Mat& x, const Mat& y) {
    Mat z;
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2; j++)
            z.a[i][j] = (x.a[i][0] * y.a[0][j] + x.a[i][1] * y.a[1][j]) % MOD;
    return z;
}

// Mistake: uses F(n) = top-left of B^(n - 1), which is right for n >= 1, but for n = 0 the
// exponent is -1, the loop never runs, and it prints 1 instead of 0.
long long fib(long long n) {
    Mat r = {{{1, 0}, {0, 1}}};
    Mat b = {{{1, 1}, {1, 0}}};
    long long e = n - 1;
    while (e > 0) {
        if (e & 1) r = mul(r, b);
        b = mul(b, b);
        e >>= 1;
    }
    return r.a[0][0];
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
        out += to_string(fib(x));
        out += '\n';
    }
    cout << out;
    return 0;
}
