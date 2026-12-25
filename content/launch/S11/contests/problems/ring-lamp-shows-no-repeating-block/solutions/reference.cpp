#include <bits/stdc++.h>
using namespace std;

const long long M = 1000000007;

long long lucas(long long m) {
    long long a = 0, b = 1;
    for (int bit = 62; bit >= 0; bit--) {
        long long c = a * ((2 * b - a + M) % M) % M, d = (a * a + b * b) % M;
        a = c;
        b = d;
        if ((m >> bit) & 1) {
            a = d;
            b = (c + d) % M;
        }
    }
    return (2 * b - a + M) % M;
}
// Return the number of safe shows that are not dull, modulo M.
long long countShows(int n) {
    vector<int> primes;
    int rest = n;
    for (int p = 2; (long long)p * p <= rest; p++) {
        if (rest % p == 0) {
            primes.push_back(p);
            while (rest % p == 0) rest /= p;
        }
    }
    if (rest > 1) primes.push_back(rest);
    vector<pair<int, int>> blocks = {{1, 1}};
    for (int q : primes) {
        int have = blocks.size();
        for (int i = 0; i < have; i++) blocks.push_back({blocks[i].first * q, -blocks[i].second});  // viz: prime
    }
    long long total = 0;
    for (auto& block : blocks)
        total = (total + block.second * lucas(n / block.first) + M) % M;  // viz: term
    long long inverse = 1, base = n % M;
    for (long long e = M - 2; e; e >>= 1) {
        if (e & 1) inverse = inverse * base % M;
        base = base * base % M;
    }
    return total * inverse % M;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        cout << countShows(n) << '\n';
    }
    return 0;
}
