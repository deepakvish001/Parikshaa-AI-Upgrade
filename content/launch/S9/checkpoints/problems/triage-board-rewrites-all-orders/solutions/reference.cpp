#include <bits/stdc++.h>
using namespace std;

const long long M = 1000000007;

// Return the rewrites added over all n! orders, modulo 1000000007.
long long totalRewrites(vector<int> s) {
    int n = s.size();
    sort(s.rbegin(), s.rend());
    vector<long long> inverse(n + 2, 1);
    for (int i = 2; i <= n; i++) inverse[i] = (M - (M / i) * inverse[M % i] % M) % M;
    long long factorial = 1;
    for (int i = 2; i <= n; i++) factorial = factorial * i % M;
    long long total = 0;
    int group = n;
    for (int i = n - 1; i >= 0; i--) {
        if (i == n - 1 || s[i] != s[i + 1]) group = i + 1;
        total = (total + factorial * inverse[group]) % M;  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n);
    for (int& x : s) cin >> x;
    cout << totalRewrites(s) << '\n';
    return 0;
}
