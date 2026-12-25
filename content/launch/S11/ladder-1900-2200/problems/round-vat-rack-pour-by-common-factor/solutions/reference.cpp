#include <bits/stdc++.h>
using namespace std;

// ops holds {type, g or r, v}. Return the answers of the type 2 operations.
vector<long long> rackTotals(long long n, const vector<array<long long, 3>>& ops) {
    const long long MOD = 1000000007;
    vector<long long> primes, divisors{1};
    long long rest = n;
    for (long long d = 2; d * d <= rest; d++) {
        if (rest % d) continue;
        primes.push_back(d);
        while (rest % d == 0) rest /= d;
    }
    if (rest > 1) primes.push_back(rest);
    for (long long p : primes) {
        size_t old = divisors.size();
        for (size_t i = 0; i < divisors.size(); i++) {
            long long x = divisors[i];
            if (i < old && x % p == 0) continue;
            if (n % (x * p) == 0) divisors.push_back(x * p);
        }
    }
    unordered_map<long long, int> place;
    for (size_t i = 0; i < divisors.size(); i++) place[divisors[i]] = i;
    vector<long long> weight(divisors.size(), 0), answers;
    for (auto& op : ops) {
        if (op[0] == 1) {
            long long g = op[1];
            vector<pair<long long, long long>> terms{{g, op[2]}};
            for (long long p : primes) {
                if ((n / g) % p) continue;
                for (size_t i = 0, len = terms.size(); i < len; i++) terms.push_back({terms[i].first * p, -terms[i].second});
            }
            for (auto [h, w] : terms) {
                long long& slot = weight[place[h]];
                slot = (slot + w + MOD) % MOD;  // viz: pour
            }
        } else {
            long long total = 0;
            for (size_t i = 0; i < divisors.size(); i++)
                total = (total + weight[i] * (op[1] / divisors[i] % MOD)) % MOD;
            answers.push_back(total);  // viz: ask
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    int q;
    cin >> n >> q;
    vector<array<long long, 3>> ops(q);
    for (auto& op : ops) {
        cin >> op[0] >> op[1];
        op[2] = 0;
        if (op[0] == 1) cin >> op[2];
    }
    for (long long x : rackTotals(n, ops)) cout << x << '\n';
    return 0;
}
