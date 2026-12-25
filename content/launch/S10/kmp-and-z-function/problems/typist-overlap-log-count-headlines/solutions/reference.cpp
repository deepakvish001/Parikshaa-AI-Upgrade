#include <bits/stdc++.h>
using namespace std;

// p[i] is the overlap after letter i (0-indexed). Return the count modulo 1000000007.
long long countHeadlines(const vector<int>& p, long long K) {
    const long long MOD = 1000000007;
    int n = p.size();
    if (p[0] != 0) return 0;
    vector<int> s(n, 0);
    for (int i = 1; i < n; i++) {
        if (p[i] > p[i - 1] + 1) return 0;
        s[i] = p[i] ? s[p[i] - 1] : i;  // viz: letter
    }
    for (int i = 1, j = 0; i < n; i++) {
        while (j && s[i] != s[j]) j = p[j - 1];
        if (s[i] == s[j]) j++;
        if (j != p[i]) return 0;
    }
    long long ways = K % MOD;
    vector<int> used(n, 1);
    for (int i = 1; i < n; i++) {
        if (p[i - 1]) used[i] = used[p[i - 1]] + (p[p[i - 1]] == 0 ? 1 : 0);
        if (p[i] == 0) ways = ways * (max(0LL, K - used[i]) % MOD) % MOD;
    }
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long K;
    cin >> n >> K;
    vector<int> p(n);
    for (int& v : p) cin >> v;
    cout << countHeadlines(p, K) << '\n';
    return 0;
}
