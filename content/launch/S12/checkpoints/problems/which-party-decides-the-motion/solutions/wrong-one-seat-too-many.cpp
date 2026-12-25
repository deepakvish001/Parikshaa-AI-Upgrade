#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

vector<long long> decideChances(int t, const vector<int>& w, const vector<int>& c) {
    long long share = power(100, MOD - 2);
    int n = w.size(), sure = 0, total = 0, top = 0;
    for (int i = 0; i < n; i++) {
        total += w[i];
        if (c[i] == 100) sure += w[i];
    }
    vector<long long> table(total + 1, 0);
    table[0] = 1;
    for (int i = 0; i < n; i++) {
        if (c[i] == 100) continue;
        long long yes = c[i] * share % MOD, no = (1 - yes + MOD) % MOD;
        top += w[i];
        for (int s = top; s >= 0; s--) table[s] = (table[s] * no + (s >= w[i] ? table[s - w[i]] * yes : 0)) % MOD;
    }
    int gap = t - sure;
    vector<long long> out;
    for (int i = 0; i < n; i++) {
        long long sum = 0;
        if (c[i] == 100) {
            for (int s = std::max(gap, 0); s < gap + w[i] && s <= total; s++) sum = (sum + table[s]) % MOD;
        } else {
            long long yes = c[i] * share % MOD, back = power((1 - yes + MOD) % MOD, MOD - 2);
            vector<long long> rest(std::max(gap, 0), 0);
            for (int s = 0; s < (int)rest.size(); s++) {
                long long old = table[s] - (s >= w[i] ? yes * rest[s - w[i]] % MOD : 0);
                rest[s] = (old + MOD) % MOD * back % MOD;
                if (s >= gap - w[i] - 1) sum = (sum + rest[s]) % MOD;
            }
        }
        out.push_back(sum);  // viz: party
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, t;
    cin >> n >> t;
    vector<int> w(n), c(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> c[i];
    for (long long v : decideChances(t, w, c)) cout << v << ' ';
    cout << '\n';
    return 0;
}
