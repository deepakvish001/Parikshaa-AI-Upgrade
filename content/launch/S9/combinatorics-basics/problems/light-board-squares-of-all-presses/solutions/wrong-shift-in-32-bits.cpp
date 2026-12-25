#include <bits/stdc++.h>
using namespace std;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % 1000000007)
        if (e & 1) r = r * b % 1000000007;
    return r;
}

long long sumSquares(const vector<int>& x) {
    const long long M = 1000000007;
    long long n = x.size();
    int used = 0;
    vector<int> always(30, (1 << 30) - 1), without(30, 0);
    for (int v : x) {
        used |= v;
        for (int b = 0; b < 30; b++) {
            if (v >> b & 1) always[b] &= v;
            else without[b] |= v;
        }
    }
    long long half = power(2, n - 1), quarter = n >= 2 ? power(2, n - 2) : 0, total = 0;
    for (int b = 0; b < 30; b++)
        for (int c = 0; c < 30; c++) {
            if (!(used >> b & 1) || !(used >> c & 1)) continue;
            bool twins = (always[b] >> c & 1) && !(without[b] >> c & 1);
            long long sets = twins ? half : quarter;
            total = (total + (long long)(int)(1u << ((b + c) % 32)) * sets) % M;  // viz: pair
        }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> x(n);
    for (int& v : x) cin >> v;
    cout << sumSquares(x) << '\n';
    return 0;
}
