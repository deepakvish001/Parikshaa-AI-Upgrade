#include <bits/stdc++.h>
using namespace std;

// f, s, b are indexed from 1. Return the answer of every query (x, y) mod 998244353.
vector<long long> counterDays(int n, const vector<int>& f, const vector<int>& s, const vector<int>& b,
                              const vector<pair<int, int>>& queries) {
    const long long M = 998244353;
    vector<long long> inv(101, 1), total(n + 1, 0), answers;
    for (int k = 2; k <= 100; k++) inv[k] = M - (M / k) * inv[M % k] % M;
    for (int i = 1; i <= n; i++) {
        long long back = 100 - f[i] - s[i];
        long long days = (100 + back * ((total[i - 1] - total[b[i] - 1] + M) % M)) % M * inv[f[i]] % M;
        total[i] = (total[i - 1] + days) % M;  // viz: counter
    }
    for (auto& [x, y] : queries) answers.push_back((total[y - 1] - total[x - 1] + M) % M);
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> f(n + 1), s(n + 1), b(n + 1);
    for (int i = 1; i <= n; i++) cin >> f[i] >> s[i] >> b[i];
    vector<pair<int, int>> queries(q);
    for (auto& [x, y] : queries) cin >> x >> y;
    for (long long a : counterDays(n, f, s, b, queries)) cout << a << '\n';
    return 0;
}
