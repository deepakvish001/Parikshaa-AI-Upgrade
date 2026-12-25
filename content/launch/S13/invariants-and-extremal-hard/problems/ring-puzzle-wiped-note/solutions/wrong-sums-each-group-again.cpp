#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

// state has 0 and 1, note has 0, 1 and ?. Return the total number of moves modulo MOD.
long long totalMoves(const string& state, const string& note) {
    int n = state.size();
    vector<int> bits(n);
    int carry = 0;
    for (int i = n - 1; i >= 0; i--) {
        if (state[i] == '1') carry ^= 1;
        bits[i] = carry;  // viz: bit
    }
    // ways[i]: fitting choices for the bits below i; low[b][i]: the sum of them when bit i is b
    vector<long long> power(n + 1, 1), ways(n + 1, 1), here(n + 1, 0);
    vector<long long> low[2] = {vector<long long>(n + 1, 0), vector<long long>(n + 1, 0)};
    for (int i = 0; i < n; i++) {
        power[i + 1] = power[i] * 2 % MOD;
        here[i + 1] = (here[i] + bits[i] * power[i]) % MOD;
        long long part[2] = {low[0][i], (low[1][i] + power[i] * ways[i]) % MOD};
        ways[i + 1] = ways[i];
        if (note[i] == '?') {
            ways[i + 1] = ways[i] * 2 % MOD;
            low[0][i + 1] = low[1][i + 1] = (part[0] + part[1]) % MOD;
        } else {
            int g = note[i] - '0';
            low[0][i + 1] = part[g];
            low[1][i + 1] = part[1 - g];
        }
    }
    long long total = 0;
    for (int i = n - 1; i >= 0; i--) {
        bool clash = note[i] != '?' && note[i] != state[i];
        if (clash || note[i] == '?') {
            long long mine = here[i + 1] * ways[i] % MOD;
            long long a = 0, b = 0, p = 1, w = 1;
            for (int j = 0; j < i; j++) {
                long long one = (b + p * w) % MOD, zero = a;
                a = note[j] == '1' ? one : zero;
                b = note[j] == '1' ? zero : one;
                if (note[j] == '?') {
                    a = b = (zero + one) % MOD;
                    w = w * 2 % MOD;
                }
                p = p * 2 % MOD;
            }
            low[0][i] = a;
            low[1][i] = b;
            if (bits[i] == 0) total += (low[1][i] + power[i] * ways[i]) % MOD - mine;
            else total += mine - low[0][i];
        }
        if (clash) break;
    }
    total %= MOD;
    return total < 0 ? total + MOD : total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        string state, note;
        cin >> state >> note;
        cout << totalMoves(state, note) << '\n';
    }
    return 0;
}
