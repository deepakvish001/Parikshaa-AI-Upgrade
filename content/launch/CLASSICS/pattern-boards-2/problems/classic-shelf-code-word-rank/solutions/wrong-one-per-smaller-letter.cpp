#include <bits/stdc++.h>
using namespace std;

// Return the position of word among all arrangements of its letters, modulo 1000000007.
long long wordRank(const string& word) {
    const long long MOD = 1000000007;
    int n = word.size();
    vector<long long> inv(n + 2, 1);
    for (int i = 2; i <= n; i++) inv[i] = (MOD - MOD / i) * inv[MOD % i] % MOD;
    int left[26] = {0};
    long long ways = 1;
    for (int i = 0; i < n; i++) {
        int c = word[i] - 'a';
        left[c]++;
        ways = ways * (i + 1) % MOD * inv[left[c]] % MOD;
    }
    long long rank = 1;
    for (int i = 0; i < n; i++) {
        int c = word[i] - 'a';
        int size = n - i;
        long long smaller = 0;
        for (int d = 0; d < c; d++) smaller += left[d] > 0;
        rank = (rank + ways * smaller % MOD * inv[size]) % MOD;
        ways = ways * left[c] % MOD * inv[size] % MOD;  // viz: pick
        left[c]--;
    }
    return rank;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string word;
    cin >> word;
    cout << wordRank(word) << '\n';
    return 0;
}
