#include <bits/stdc++.h>
using namespace std;

// roles[h - 1] is the role of height h. Return the number of matching orders, mod 1000000007.
long long countLineups(int n, const string& roles) {
    const long long mod = 1000000007;
    vector<long long> ways(n + 2, 0), nxt(n + 2, 0);
    ways[0] = 1;
    long long done = 0;
    for (int i = 0; i < n; i++) {
        char role = roles[i];
        fill(nxt.begin(), nxt.end(), 0);
        for (int c = 0; c <= min(i, n - 1); c++) {
            long long v = ways[c];
            if (!v) continue;
            if (role == 'V' || role == '?') nxt[c + 1] = (nxt[c + 1] + v * (c + 1)) % mod;
            if (role == 'S' || role == '?') nxt[c] = (nxt[c] + (int)((unsigned)v * (unsigned)(2 * c + 2))) % mod;
            if (role == 'P' || role == '?') {
                if (c) nxt[c - 1] = (nxt[c - 1] + v * (c + 1)) % mod;
                else if (i == n - 1) done = v;
            }
        }
        ways.swap(nxt);  // viz: add
    }
    return done;
}

int main() {
    int n;
    string roles;
    cin >> n >> roles;
    cout << countLineups(n, roles) << '\n';
    return 0;
}
