#include <bits/stdc++.h>
using namespace std;

// mood[i] is the mood of pot i + 1. Return the number of happy rows modulo 1000000007.
long long shelfRows(int n, const string& mood) {
    const long long mod = 1000000007;
    if (n == 1) return 1;
    vector<vector<long long>> ways(3, vector<long long>(n + 3, 0));
    if (mood[0] != 'P') {
        ways[0][1] = 1;
        ways[1][1] = 2;
    }
    for (int i = 1; i < n; i++) {
        char kind = mood[i];
        vector<vector<long long>> next(3, vector<long long>(n + 3, 0));
        int top = min(i, n - i) + 1;
        for (int w = 0; w < 3; w++) {
            long long open = 2 - w;
            for (int k = 1; k <= top; k++) {
                long long v = ways[w][k];
                if (!v) continue;
                if (kind != 'P') {
                    next[w][k + 1] = (next[w][k + 1] + v * (k + 1 - w)) % mod;
                    if (open) next[w + 1][k + 1] = (next[w + 1][k + 1] + v * open) % mod;
                }
                if (kind != 'S') {
                    next[w][k - 1] = (next[w][k - 1] + v * (k - 1)) % mod;
                    if (open) next[w + 1][k] = (next[w + 1][k] + v * open) % mod;
                }
                if (kind == 'A') next[w][k] = (next[w][k] + v * (2 * k - w)) % mod;
            }
        }
        ways.swap(next);  // viz: pot
    }
    return (ways[0][1] + ways[1][1] + ways[2][1]) % mod;
}

int main() {
    int n;
    string mood;
    cin >> n >> mood;
    cout << shelfRows(n, mood) << '\n';
    return 0;
}
