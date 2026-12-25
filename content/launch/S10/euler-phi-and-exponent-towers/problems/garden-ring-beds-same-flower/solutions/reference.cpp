#include <bits/stdc++.h>
using namespace std;

long long power(long long b, long long e, long long m) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % m;
        b = b * b % m;
        e >>= 1;
    }
    return r;
}

// rules[i] is the number of day i+1. Return the number of groups after each day.
vector<long long> groupCounts(int p, int k, const vector<int>& rules) {
    long long m = 1;
    for (int i = 0; i < k; i++) m *= p;
    long long phi = m / p * (p - 1);
    vector<long long> primes;
    long long rest = phi;
    for (long long d = 2; d * d <= rest; d++) {
        if (rest % d == 0) {
            primes.push_back(d);
            while (rest % d == 0) rest /= d;
        }
    }
    if (rest > 1) primes.push_back(rest);

    long long L = 1, groups = m;
    vector<long long> answers;
    for (int a : rules) {
        if (power(a, L, m) != 1) {
            long long order = phi;
            for (long long q : primes)
                while (order % q == 0 && power(a, order / q, m) == 1) order /= q;
            L = L / __gcd(L, order) * order;

            groups = 1;
            long long pj = 1;
            for (int j = 1; j <= k; j++) {
                pj *= p;
                long long image = L / __gcd(L, m / pj);
                groups += (pj - pj / p) / image;  // viz: class
            }
        }
        answers.push_back(groups);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int p, k, n;
    cin >> p >> k >> n;
    vector<int> rules(n);
    for (int& a : rules) cin >> a;
    vector<long long> answers = groupCounts(p, k, rules);
    for (int i = 0; i < n; i++) cout << answers[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
