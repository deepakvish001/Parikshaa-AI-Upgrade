#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
typedef array<array<long long, 10>, 10> Mat;

Mat mul(const Mat& a, const Mat& b) {
    Mat c{};
    for (int i = 0; i < 10; i++)
        for (int j = 0; j < 10; j++)
            for (int k = 0; k < 10; k++) c[i][j] = (c[i][j] + a[i][k] * b[k][j]) % MOD;
    return c;
}
long long freshMessages(const vector<int>& lengths, long long T) {
    Mat step{};
    for (int len : lengths) step[0][len - 1]++;
    for (int i = 1; i < 10; i++) step[i][i - 1] = 1;
    vector<Mat> powers{step};
    while ((1LL << powers.size()) <= T) powers.push_back(mul(powers.back(), powers.back()));
    auto allMessages = [&](long long t) {
        long long state[10] = {1};
        for (int bit = 0; t; t >>= 1, bit++) {
            if (t & 1) {  // viz: bit
                long long next[10] = {};
                for (int i = 0; i < 10; i++)
                    for (int j = 0; j < 10; j++) next[i] = (next[i] + powers[bit][i][j] * state[j]) % MOD;
                copy(next, next + 10, state);
            }
        }
        return state[0];
    };
    vector<pair<long long, int>> divisors{{1, 1}};
    long long rest = T;
    auto addPrime = [&](long long p) {
        int m = divisors.size();
        for (int i = 0; i < m; i++) divisors.push_back({divisors[i].first * p, -divisors[i].second});
    };
    for (long long p = 2; p * p <= rest; p++) {
        if (rest % p) continue;
        addPrime(p);
        while (rest % p == 0) rest /= p;
    }
    if (rest > 1) addPrime(rest);
    long long total = 0;
    for (auto& [d, sign] : divisors) total = (total + sign * allMessages(T / d) + MOD) % MOD;  // viz: add
    return total;
}

int main() {
    int k;
    long long T;
    cin >> k >> T;
    vector<int> lengths(k);
    for (int& x : lengths) cin >> x;
    cout << freshMessages(lengths, T) << '\n';
    return 0;
}
