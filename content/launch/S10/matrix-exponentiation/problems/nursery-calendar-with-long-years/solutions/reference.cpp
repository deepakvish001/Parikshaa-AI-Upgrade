#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
typedef array<long long, 4> Mat;

Mat times(const Mat& x, const Mat& y) {
    return {(x[0] * y[0] + x[1] * y[2]) % MOD, (x[0] * y[1] + x[1] * y[3]) % MOD,
            (x[2] * y[0] + x[3] * y[2]) % MOD, (x[2] * y[1] + x[3] * y[3]) % MOD};
}

Mat power(Mat base, long long e) {
    Mat result = {1, 0, 0, 1};
    for (; e > 0; e >>= 1) {
        if (e & 1) result = times(base, result);
        base = times(base, base);
    }
    return result;
}

Mat monthOf(long long x) { return {0, x % MOD, 1, 1}; }

long long plantsAfter(long long n, long long k, long long d, long long y, long long g, const vector<long long>& c) {
    long long m = c.size();
    Mat year = {1, 0, 0, 1};
    for (long long x : c) year = times(monthOf(x), year);  // viz: month
    Mat block = times(monthOf(d), power(year, k));
    long long length = k * m + 1, rest = n % length;
    Mat all = power(block, n / length);
    all = times(power(year, rest / m), all);  // viz: jump
    for (long long i = 0; i < rest % m; i++) all = times(monthOf(c[i]), all);
    y %= MOD, g %= MOD;
    return ((all[0] + all[2]) % MOD * y + (all[1] + all[3]) % MOD * g) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long m, n, k, d, y, g;
    cin >> m >> n >> k >> d >> y >> g;
    vector<long long> c(m);
    for (auto& x : c) cin >> x;
    cout << plantsAfter(n, k, d, y, g, c) << '\n';
    return 0;
}
