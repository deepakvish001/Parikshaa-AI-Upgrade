#include <bits/stdc++.h>
using namespace std;

// Return the expected number of further spins, modulo 10^9 + 7.
long long spinsLeft(int k, const string& w, const string& h) {
    const long long mod = 1000000007;
    int m = w.size();
    vector<int> pi(m + 1, 0);
    int j = 0;
    for (int i = 1; i < m; i++) {
        while (j > 0 && w[i] != w[j]) j = pi[j];
        if (w[i] == w[j]) j++;
        pi[i + 1] = j;
    }
    j = 0;
    for (char ch : h) {
        while (j > 0 && ch != w[j]) j = pi[j];
        if (ch == w[j]) j++;  // viz: read
        if (j == m) return 0;
    }
    vector<long long> value(m + 1, 0);
    long long power = 1;
    for (int x = 1; x <= m; x++) {
        power = power * k % mod;
        value[x] = (power + value[pi[x]]) % mod;  // viz: chain
    }
    return (value[m] - value[j] + mod) % mod;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    string w, h;
    cin >> k >> w >> h;
    if (h == "-") h = "";
    cout << spinsLeft(k, w, h) << '\n';
    return 0;
}
