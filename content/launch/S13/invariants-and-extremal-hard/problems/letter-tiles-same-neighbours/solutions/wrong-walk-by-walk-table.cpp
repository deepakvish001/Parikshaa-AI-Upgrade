#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;
const int TOP = 200000;
long long fact[TOP + 1], back_[TOP + 1];

long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

void prepare() {
    fact[0] = 1;
    for (int i = 1; i <= TOP; i++) fact[i] = fact[i - 1] * i % MOD;
    back_[TOP] = power(fact[TOP], MOD - 2);
    for (int i = TOP; i > 0; i--) back_[i - 1] = back_[i] * i % MOD;
}

// s uses the first k letters. Return the number of reachable strings modulo MOD.
long long countRows(int k, const string& s) {
    if (fact[0] == 0) prepare();
    string stack;
    for (char c : s) {
        if (stack.size() > 1 && stack[stack.size() - 2] == c) stack.pop_back();
        else stack.push_back(c);  // viz: push
    }
    int steps = (int)s.size() - 1, trips = ((int)s.size() - (int)stack.size()) / 2;
    {
        vector<long long> now(steps + 3, 0), after(steps + 3, 0);
        now[0] = 1;
        for (int step = 1; step <= steps; step++) {
            after[0] = k * now[1] % MOD;
            for (int d = 1; d <= step; d++) after[d] = (now[d - 1] + (k - 1) * now[d + 1]) % MOD;
            swap(now, after);
        }
        return now[(int)stack.size() - 1];
    }
    long long total = 0, p = 1, before = 0;
    for (int i = 0; i <= trips; i++) {
        long long ways = fact[steps] * back_[i] % MOD * back_[steps - i] % MOD;
        total = (total + (ways - before) * p) % MOD;
        before = ways;
        p = p * (k - 1) % MOD;
    }
    return total < 0 ? total + MOD : total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int k;
        string s;
        cin >> k >> s;
        cout << countRows(k, s) << '\n';
    }
    return 0;
}
