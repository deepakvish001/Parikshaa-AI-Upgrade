#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;
long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// x^n modulo x^order = sum tail[e] * x^e
vector<long long> powerOfX(long long n, const vector<long long>& tail) {
    int order = tail.size(), bits = 0;
    while (n >> bits) bits++;
    vector<long long> r(order, 0);
    r[0] = 1;
    for (int b = bits - 1; b >= 0; b--) {
        vector<long long> square(2 * order, 0);
        int shift = n >> b & 1;
        for (int i = 0; i < order; i++)
            for (int j = 0; j < order; j++) square[i + j + shift] = (square[i + j + shift] + r[i] * r[j]) % MOD;
        for (int e = 2 * order - 1; e >= order; e--)
            for (int j = 0; j < order; j++) square[e - order + j] = (square[e - order + j] + square[e] * tail[j]) % MOD;
        for (int i = 0; i < order; i++) r[i] = square[i];  // viz: bit
    }
    return r;
}

// w[0] is the weight of losing one drop, w[j] of gaining j drops. Return the answers.
vector<long long> expectedMinutes(long long N, const vector<long long>& w, const vector<long long>& starts) {
    int k = (int)w.size() - 1, order = k + 2;
    long long inv = power(w[0], MOD - 2), total = 0;
    for (long long x : w) total += x;
    total = total % MOD * inv % MOD;
    // f(y) = value at N - y drops:  f(y+1) = total * f(y) - sum w[j]/w[0] * f(y-j) - total
    vector<long long> plain(k + 3, 0), tail(order);
    plain[0] = 1;
    plain[1] = (MOD - total) % MOD;
    for (int j = 1; j <= k; j++) plain[j + 1] = w[j] * inv % MOD;
    for (int i = 1; i <= order; i++) tail[order - i] = (plain[i - 1] - plain[i] + MOD) % MOD;
    // f(y) = first * c + second, where c is the value at N - 1 drops
    auto far = [&](long long y) {
        vector<long long> r = powerOfX(y + k - 1, tail);
        long long second = r[k + 1] * total % MOD;
        return pair<long long, long long>((r[k] + second) % MOD, (MOD - second) % MOD);
    };
    vector<long long> last(k + 2, 0);
    long long steps = 0;
    for (long long y = 0; y < N; y++) {
        long long v = last[y % (k + 2)] * total % MOD;
        for (int j = 1; j <= k && j <= y; j++) v += last[(y - j) % (k + 2)] * plain[j + 1] % MOD;
        last[(y + 1) % (k + 2)] = v % MOD;
        steps += v & 1;
    }
    if (steps < 0) return {};
    auto edge = far(N);
    long long c = (MOD - edge.second) % MOD * power(edge.first, MOD - 2) % MOD;
    vector<long long> answer;
    for (long long s : starts) {
        auto here = far(N - s);
        answer.push_back((here.first * c + here.second) % MOD);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long N;
    int k, q;
    cin >> N >> k >> q;
    vector<long long> w(k + 1), starts(q);
    for (auto& x : w) cin >> x;
    for (auto& x : starts) cin >> x;
    for (long long x : expectedMinutes(N, w, starts)) cout << x << '\n';
    return 0;
}
