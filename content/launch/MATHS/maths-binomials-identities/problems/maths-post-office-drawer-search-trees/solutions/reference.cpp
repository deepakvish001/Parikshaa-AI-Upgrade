#include <bits/stdc++.h>
using namespace std;

const long long M = 1000000007LL;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

long long countCabinets(int n, const vector<int>& path) {
    int top = 2 * n + 2;
    vector<long long> fact(top, 1), inv(top, 1);
    for (int i = 1; i < top; i++) fact[i] = fact[i - 1] * i % M;
    inv[top - 1] = power(fact[top - 1], M - 2);
    for (int i = top - 1; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    auto catalan = [&](int m) { return fact[2 * m] * inv[m] % M * inv[m + 1] % M; };
    int lo = 0, hi = n + 1;
    long long result = 1;
    int d = path.size();
    for (int j = 0; j < d; j++) {
        int key = path[j];
        if (key <= lo || key >= hi) return 0;
        if (j + 1 == d) {
            result = result * catalan(key - lo - 1) % M * catalan(hi - key - 1) % M;  // viz: last
        } else if (path[j + 1] < key) {
            result = result * catalan(hi - key - 1) % M;  // viz: left
            hi = key;
        } else {
            result = result * catalan(key - lo - 1) % M;  // viz: right
            lo = key;
        }
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> path(d);
    for (int& x : path) cin >> x;
    cout << countCabinets(n, path) << '\n';
    return 0;
}
