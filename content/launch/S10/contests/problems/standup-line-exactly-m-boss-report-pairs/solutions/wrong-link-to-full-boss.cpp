#include <bits/stdc++.h>
using namespace std;

// boss[i] is the boss of agent i for i = 2..n. Return the count modulo 998244353.
long long countLines(int n, const vector<int>& boss, int m) {
    const long long mod = 998244353;
    vector<array<vector<long long>, 3>> ways(n + 1);
    for (int v = 1; v <= n; v++) ways[v] = {vector<long long>{1}, vector<long long>{0}, vector<long long>{0}};
    for (int child = n; child > 1; child--) {
        int parent = boss[child];
        int s = ways[child][0].size(), t = ways[parent][0].size();
        array<vector<long long>, 3> merged;
        for (auto& poly : merged) poly.assign(s + t, 0);
        for (int j = 0; j < s; j++) {
            long long free_child = (ways[child][0][j] + ways[child][1][j]) % mod;
            long long cut = (ways[child][0][j] + 2 * (ways[child][1][j] + ways[child][2][j])) % mod;
            for (int i = 0; i < t; i++) {
                for (int d = 0; d < 3; d++) merged[d][i + j] = (merged[d][i + j] + ways[parent][d][i] * cut) % mod;
                merged[2][i + j + 1] = (merged[2][i + j + 1] + ways[parent][2][i] * free_child) % mod;
                for (int d = 1; d < 3; d++) merged[d][i + j + 1] = (merged[d][i + j + 1] + ways[parent][d - 1][i] * free_child) % mod;
            }
        }
        ways[child] = {};
        ways[parent] = merged;  // viz: merge
    }
    vector<long long> factorial(n + 1, 1), inverse(n + 1, 1);
    for (int i = 1; i <= n; i++) factorial[i] = factorial[i - 1] * i % mod;
    long long base = factorial[n];
    for (long long e = mod - 2; e > 0; e >>= 1) {
        if (e & 1) inverse[n] = inverse[n] * base % mod;
        base = base * base % mod;
    }
    for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % mod;
    long long answer = 0;
    for (int j = m; j < n; j++) {
        long long total = (ways[1][0][j] + 2 * (ways[1][1][j] + ways[1][2][j])) % mod;
        long long term = factorial[j] * inverse[m] % mod * inverse[j - m] % mod * total % mod * factorial[n - j] % mod;
        answer = (answer + ((j - m) % 2 ? mod - term : term)) % mod;
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> boss(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> boss[i];
    cout << countLines(n, boss, m) << '\n';
    return 0;
}
