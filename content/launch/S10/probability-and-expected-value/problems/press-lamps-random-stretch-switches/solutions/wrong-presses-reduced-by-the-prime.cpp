#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

long long power(long long b, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return r;
}

// Return the expected number of glowing stretches modulo 998244353.
long long glowingStretches(int n, long long k, const vector<int>& left, const vector<int>& right) {
    vector<int> ends(n + 1, 0);
    for (size_t j = 0; j < left.size(); j++) {
        ends[left[j] - 1]++;
        ends[right[j]]++;
    }
    long long share = power(left.size(), MOD - 2);
    long long total = 0;
    k %= MOD;
    for (int gap = 0; gap <= n; gap++) {
        long long same = power((1 - 2LL * ends[gap] * share % MOD + MOD) % MOD, k);
        total = (total + 1 - same + MOD) % MOD;  // viz: gap
    }
    return total * power(4, MOD - 2) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<int> left(m), right(m);
    for (int j = 0; j < m; j++) cin >> left[j] >> right[j];
    cout << glowingStretches(n, k, left, right) << '\n';
    return 0;
}
