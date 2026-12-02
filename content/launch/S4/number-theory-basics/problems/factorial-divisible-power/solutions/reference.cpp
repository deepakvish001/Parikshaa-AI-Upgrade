#include <bits/stdc++.h>
using namespace std;

const int LIMIT = 1000000;   // m <= 10^12, so every prime we must try is at most 10^6

// how many factors p are in n! = n / p + n / p^2 + ..., without ever forming p^i
long long powerInFactorial(long long n, long long p) {
    long long count = 0;
    while (n > 0) {
        n /= p;
        count += n;
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    vector<char> composite(LIMIT + 1, 0);
    vector<int> primes;
    for (int i = 2; i <= LIMIT; i++) {
        if (composite[i]) continue;
        primes.push_back(i);
        for (long long j = (long long)i * i; j <= LIMIT; j += i) composite[j] = 1;
    }
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long n, m;
        cin >> n >> m;
        // factorize m by the sieved primes up to sqrt(m)
        vector<pair<long long, int>> factors;
        long long x = m;
        for (int p : primes) {
            if ((long long)p * p > x) break;
            if (x % p == 0) {
                int e = 0;
                while (x % p == 0) {
                    x /= p;
                    e++;
                }
                factors.push_back({p, e});
            }
        }
        if (x > 1) factors.push_back({x, 1});   // the leftover is 1 prime, maybe above 10^6
        long long best = -1;
        for (auto [p, e] : factors) {
            long long cnt = powerInFactorial(n, p);
            if (best == -1 || cnt / e < best) {
                best = cnt / e;   // viz: factor
            }
        }
        out += to_string(best);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
