#include <bits/stdc++.h>
using namespace std;

// Mistake: prints the leftover prime but forgets that it also doubles the number of divisors,
// so 97 prints "1 97^1" instead of "2 97^1".
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<long long> xs(q);
    for (auto& x : xs) cin >> x;
    const int LIM = 1000000;
    vector<char> isP(LIM + 1, 1);
    isP[0] = isP[1] = 0;
    for (long long i = 2; i * i <= LIM; i++)
        if (isP[i])
            for (long long j = i * i; j <= LIM; j += i) isP[j] = 0;
    vector<long long> primes;
    for (int i = 2; i <= LIM; i++)
        if (isP[i]) primes.push_back(i);
    for (long long x : xs) {
        long long orig = x, d = 1;
        string parts;
        for (long long p : primes) {
            if (p * p > orig) break;
            if (x % p) continue;
            int e = 0;
            while (x % p == 0) x /= p, e++;
            parts += " " + to_string(p) + "^" + to_string(e);
            d *= e + 1;
        }
        if (x > 1) parts += " " + to_string(x) + "^1";
        cout << d << parts << "\n";
    }
    return 0;
}
