#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;
long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// 1 / probability of every colour of a box
vector<long long> oddsOf(const vector<int>& box) {
    long long total = 0;
    for (int w : box) total += w;
    vector<long long> odds;
    for (int w : box) odds.push_back(total * power(w, MOD - 2) % MOD);
    return odds;
}

// boxA[c - 1] and boxB[c - 1] are the weights of colour c. Return the expectation modulo MOD.
long long expectedBeads(const vector<int>& pattern, const vector<int>& boxA, const vector<int>& boxB) {
    int n = pattern.size();
    vector<long long> odds[2] = {oddsOf(boxA), oddsOf(boxB)};
    for (size_t c = 0; c < boxA.size(); c++) {
        long long chance = (power(odds[0][c], MOD - 2) + power(odds[1][c], MOD - 2)) * ((MOD + 1) / 2) % MOD;
        odds[0][c] = odds[1][c] = power(chance, MOD - 2);
    }
    vector<long long> coin[2] = {vector<long long>(n + 1, 1), vector<long long>(n + 1, 1)};
    for (int i = 0; i < n; i++)
        for (int s = 0; s < 2; s++) coin[s][i + 1] = coin[s][i] * odds[(s + i) % 2][pattern[i] - 1] % MOD;  // viz: coin
    vector<int> link(n + 1, 0);
    for (int i = 1, j = 0; i < n; i++) {
        while (j > 0 && pattern[i] != pattern[j]) j = link[j];
        if (pattern[i] == pattern[j]) j++;
        link[i + 1] = j;
    }
    // money[last][start]: 0 is box A, 1 is box B
    long long money[2][2] = {{0, 0}, {0, 0}};
    for (int j = n; j > 0; j = link[j])
        for (int last = 0; last < 2; last++) {
            int start = (last + j + 1) % 2;
            money[last][start] = (money[last][start] + coin[start][j]) % MOD;  // viz: border
        }
    // x = P(last bead from A) = (players from A) - (players from B)
    long long gainA = (money[0][0] - money[0][1] + MOD) % MOD;
    long long gainB = (money[1][0] - money[1][1] + MOD) % MOD;
    long long x = gainB * power((1 - gainA + gainB + MOD) % MOD, MOD - 2) % MOD;
    long long lastA = (money[0][0] + money[0][1]) % MOD, lastB = (money[1][0] + money[1][1]) % MOD;
    return (x * lastA + (MOD + 1 - x) * lastB) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> pattern(n), boxA(m), boxB(m);
    for (int& x : pattern) cin >> x;
    for (int& x : boxA) cin >> x;
    for (int& x : boxB) cin >> x;
    cout << expectedBeads(pattern, boxA, boxB) << '\n';
    return 0;
}
