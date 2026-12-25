#include <bits/stdc++.h>
using namespace std;

const long long M = 1000000007LL;
const int N = 200003;
long long fact[N], inv_[N];

long long power(long long b, long long e) {
    long long r = 1;
    while (e) {
        if (e & 1) r = r * b % M;
        b = b * b % M;
        e >>= 1;
    }
    return r;
}

long long choose(int a, int b) {
    if (b > a) return 0;
    return fact[a] * inv_[b] % M * inv_[a - b] % M;
}

long long upto(int n, long long k) {
    return ((k + 1) * choose(n + 1, k + 2) + k * choose(n + 1, k + 1)) % M;
}

// queries[t] = {L, R, k}. Return the totals modulo 1000000007.
vector<long long> teaBills(const vector<array<int, 3>>& queries) {
    fact[0] = 1;
    for (int i = 1; i < N; i++) fact[i] = fact[i - 1] * i % M;
    inv_[N - 1] = power(fact[N - 1], M - 2);
    for (int i = N - 1; i > 0; i--) inv_[i - 1] = inv_[i] * i % M;
    vector<long long> answers;
    for (const auto& [low, high, k] : queries) {
        long long total = 0;
        for (int i = low; i <= high; i++) total = (total + (long long)i * choose(i, k)) % M;
        answers.push_back(total);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<array<int, 3>> queries(q);
    for (auto& a : queries) cin >> a[0] >> a[1] >> a[2];
    for (long long value : teaBills(queries)) cout << value << '\n';
    return 0;
}
