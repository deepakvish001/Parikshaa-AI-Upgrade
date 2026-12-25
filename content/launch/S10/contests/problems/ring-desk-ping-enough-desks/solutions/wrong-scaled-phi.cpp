#include <bits/stdc++.h>
using namespace std;

vector<long long> primesOf(long long n) {
    vector<long long> found;
    for (long long d = 2; d * d <= n; d += (d == 2 ? 1 : 2)) {
        if (n % d == 0) {
            found.push_back(d);
            while (n % d == 0) n /= d;
        }
    }
    if (n > 1) found.push_back(n);
    return found;
}

long long countSteps(long long n, long long K, long long m) {
    vector<long long> primes = primesOf(n);
    vector<long long> divisors = {1};
    for (long long p : primes) {
        int before = divisors.size();
        vector<long long> more;
        for (long long power = p; n % power == 0; power *= p)
            for (int i = 0; i < before; i++) more.push_back(divisors[i] * power);
        divisors.insert(divisors.end(), more.begin(), more.end());
    }
    sort(divisors.begin(), divisors.end());
    long long total = 0;
    for (long long g : divisors) {
        if (g > n / m) break;
        long long rest = n / g;
        vector<pair<long long, int>> terms = {{1, 1}};
        for (long long p : primes) {
            if (rest % p != 0) continue;
            int before = terms.size();
            for (int i = 0; i < before; i++) terms.push_back({terms[i].first * p, -terms[i].second});
        }
        long long upto = K / g, part = 0;
        long long phi = 0;
        for (auto& term : terms) phi += term.second * (rest / term.first);
        part = (long long)((long double)upto * phi / rest);
        total += part;  // viz: group
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n, K, m;
        cin >> n >> K >> m;
        cout << countSteps(n, K, m) << '\n';
    }
    return 0;
}
