#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

static long long power(long long b, long long e) {
    long long r = 1;
    for (b %= MOD; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// Question j has n[j] cots, m[j] colours and k[j] matching pairs. Return the list of answers.
vector<long long> countColourings(int q, const vector<int>& n, const vector<int>& m, const vector<int>& k) {
    int top = *max_element(n.begin(), n.end());
    vector<long long> fact(top + 1, 1), inv(top + 1, 1);
    for (int i = 2; i <= top; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[top] = power(fact[top], MOD - 2);
    for (int i = top; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    auto choose = [&](int a, int b) -> long long {
        if (b < 0 || b > a) return 0;
        return fact[a] * inv[b] % MOD * inv[a - b] % MOD;
    };
    vector<long long> out;
    for (int j = 0; j < q; j++) {
        long long answer = 0;
        if (2LL * k[j] <= n[j]) {
            int left = n[j] - k[j];
            long long places = (choose(left, k[j]) + choose(left - 1, k[j] - 1)) % MOD;
            long long other = m[j] - 1;
            long long paint = (power(other, left) + (left % 2 == 0 ? other : MOD - other)) % MOD;
            answer = places * paint % MOD;
        }
        out.push_back(answer);  // viz: ask
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> n(q), m(q), k(q);
    for (int j = 0; j < q; j++) cin >> n[j] >> m[j] >> k[j];
    for (long long x : countColourings(q, n, m, k)) cout << x << '\n';
    return 0;
}
