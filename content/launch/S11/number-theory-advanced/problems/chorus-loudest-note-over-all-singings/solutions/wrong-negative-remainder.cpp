#include <bits/stdc++.h>
using namespace std;

const long long P = 1000000007;

long long power_of(long long b, long long e) {
    long long r = 1;
    for (b %= P; e; e >>= 1, b = b * b % P)
        if (e & 1) r = r * b % P;
    return r;
}

// c holds the k highest allowed notes. Return the sum modulo 1000000007.
long long loudestTotal(int k, vector<long long> c) {
    sort(c.begin(), c.end());
    vector<long long> prefix(k + 1, 1);
    for (int i = 0; i < k; i++) prefix[i + 1] = prefix[i] * c[i] % P;
    int size = k + 2;
    long long factorial = 1;
    for (int i = 2; i < size; i++) factorial = factorial * i % P;
    vector<long long> inverse(size, 1), power(size, 1), value(size), after(size);
    inverse[size - 1] = power_of(factorial, P - 2);
    for (int i = size - 1; i > 0; i--) inverse[i - 1] = inverse[i] * i % P;
    long long rest = 0;
    for (int e = 1; e <= k; e++) {
        for (int i = 0; i < size; i++) power[i] = power[i] * i % P;
        long long running = 0;
        for (int i = 0; i <= e + 1; i++) {
            running = (running + power[i]) % P;  // viz: sum
            value[i] = running;
        }
        int j = k - e;
        long long low = j ? c[j - 1] - 1 : 0, high = c[j] - 1;
        if (high <= low) continue;
        auto upto = [&](long long n) -> long long {
            int d = e + 1;
            if (n <= d) return value[n];
            after[d] = 1;
            for (int i = d; i > 0; i--) after[i - 1] = after[i] * (n - i) % P;
            long long before = 1, total = 0;
            for (int i = 0; i <= d; i++) {
                long long term = value[i] * before % P * after[i] % P * inverse[i] % P * inverse[d - i] % P;
                total = (total + ((d - i) & 1 ? P - term : term)) % P;
                before = before * (n - i) % P;
            }
            return total;
        };
        rest = (rest + prefix[j] * ((upto(high) - upto(low) + P) % P)) % P;  // viz: add
    }
    return (c[k - 1] * prefix[k] % P - rest) % P;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<long long> c(k);
    for (auto& v : c) cin >> v;
    cout << loudestTotal(k, c) << '\n';
    return 0;
}
