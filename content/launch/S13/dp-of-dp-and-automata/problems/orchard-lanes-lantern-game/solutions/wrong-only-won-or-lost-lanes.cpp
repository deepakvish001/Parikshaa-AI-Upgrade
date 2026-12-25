#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;
long long power(long long base, long long exponent) {
    long long result = 1;
    for (base %= MOD; exponent > 0; exponent >>= 1) {
        if (exponent & 1) result = result * base % MOD;
        base = base * base % MOD;
    }
    return result;
}

// types[i] is the list of jumps of type i.
int firstWins(int n, long long r, const vector<vector<int>>& types) {
    // state: the numbers of the next stones in base 5, the nearest one in the lowest digit
    const int size4 = 625;
    const int shift[5] = {0, 1, 5, 25, 125};
    vector<int> cnt(size4, 0);
    cnt[0] = 1;
    vector<long long> front(8, 0);
    for (int behind = 0; behind < n; behind++) {
        vector<int> after(size4, 0);
        fill(front.begin(), front.end(), 0);
        for (int state = 0; state < size4; state++) {
            if (cnt[state] == 0) continue;
            for (const vector<int>& jumps : types) {
                int reached = 0;
                for (int j : jumps) {
                    if (j <= behind) reached |= 1 << (state / shift[j] % 5);
                }
                int g = 0;
                while (reached >> g & 1) g++;
                int to = (state * 5 + g) % size4;
                after[to] = (after[to] + cnt[state]) % MOD;
                front[g] = (front[g] + cnt[state]) % MOD;
            }
        }
        cnt = after;  // viz: stone
    }
    for (int g = 2; g < 8; g++) {
        front[1] = (front[1] + front[g]) % MOD;
        front[g] = 0;
    }
    long long everything = 0, zero = 0;
    for (int x = 0; x < 8; x++) {
        long long value = 0;
        for (int g = 0; g < 8; g++) value += __builtin_popcount(g & x) % 2 ? MOD - front[g] : front[g];
        long long lanes = power(value, r);
        if (x == 0) everything = lanes;
        zero = (zero + lanes) % MOD;
    }
    return (int)((everything - zero * power(8, MOD - 2) % MOD + MOD) % MOD);
}

int main() {
    int n, t;
    long long r;
    cin >> n >> r >> t;
    vector<vector<int>> types(t);
    for (auto& jumps : types) {
        int c;
        cin >> c;
        jumps.resize(c);
        for (int& j : jumps) cin >> j;
    }
    cout << firstWins(n, r, types) << '\n';
    return 0;
}
