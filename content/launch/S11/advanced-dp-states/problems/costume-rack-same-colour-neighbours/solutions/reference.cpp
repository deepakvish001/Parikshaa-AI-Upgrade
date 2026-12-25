#include <bits/stdc++.h>
using namespace std;

// a[i] costumes of colour i. Return the number of rows with exactly k twin pairs, mod 1000000007.
long long countRacks(int m, int k, const vector<int>& a) {
    const long long mod = 1000000007;
    int n = accumulate(a.begin(), a.end(), 0);
    vector<vector<long long>> pick(n + 2, vector<long long>(n + 2, 0));
    for (int i = 0; i <= n + 1; i++) {
        pick[i][0] = 1;
        for (int j = 1; j <= i; j++) pick[i][j] = (pick[i - 1][j - 1] + pick[i - 1][j]) % mod;
    }
    vector<long long> ways(1, 1);
    int length = 0;
    for (int c : a) {
        vector<long long> nxt(length + c, 0);
        int gaps = length + 1;
        for (int s = 0; s < (int)ways.size(); s++) {
            if (!ways[s]) continue;
            for (int b = 1; b <= min(c, gaps); b++) {
                long long base = ways[s] * pick[c - 1][b - 1] % mod;
                for (int j = max(0, b - (gaps - s)); j <= min(b, s); j++) {
                    int t = s - j + c - b;
                    nxt[t] = (nxt[t] + base * pick[s][j] % mod * pick[gaps - s][b - j]) % mod;
                }
            }
        }
        ways.swap(nxt);
        length += c;  // viz: colour
    }
    return k < (int)ways.size() ? ways[k] : 0;
}

int main() {
    int m, k;
    cin >> m >> k;
    vector<int> a(m);
    for (int& x : a) cin >> x;
    cout << countRacks(m, k, a) << '\n';
    return 0;
}
