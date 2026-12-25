#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
long long solve(const vector<int>& counts, const vector<long long>& worth) {
    if (counts.size() == 1) return worth[counts[0]];  // viz: leaf
    size_t half = counts.size() / 2;
    vector<int> low(counts.begin(), counts.begin() + half), high(counts.begin() + half, counts.end()), both(half);
    for (size_t i = 0; i < half; i++) both[i] = low[i] + high[i];
    long long free = solve(both, worth);
    return (free - solve(low, worth) - solve(high, worth)) % MOD;
}

// vats are masks below 2^k. Return the number of well shaded groups mod 1000000007.
long long countPicks(int k, const vector<int>& vats) {
    vector<long long> worth(vats.size() + 1, 0);
    worth[0] = 1;
    for (size_t i = 1; i <= vats.size(); i++) worth[i] = 2 * worth[i - 1] % MOD;
    vector<int> counts(1 << k, 0);
    for (int v : vats) counts[v]++;
    return (solve(counts, worth) % MOD + MOD) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, n;
    cin >> k >> n;
    vector<int> vats(n);
    for (int& v : vats) cin >> v;
    cout << countPicks(k, vats) << '\n';
    return 0;
}
