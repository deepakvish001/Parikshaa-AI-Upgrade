#include <bits/stdc++.h>
using namespace std;

// tags has n numbers. Return the number of ways modulo 1000000007.
int countWays(int n, const vector<int>& tags) {
    const int mod = 1000000007;
    vector<int> ways(n + 1, 0);
    ways[0] = 1;
    int done = 0;
    for (int tag : tags) {
        vector<int> next(n + 1, 0);
        for (int c = 0; c <= done; c++) {
            next[c + 1] = (next[c + 1] + ways[c]) % mod;
            if (c == tag) next[c] = (next[c] + ways[c]) % mod;
        }
        ways.swap(next);
        done++;
    }
    int total = 0;
    for (int c = 0; c <= n; c++) total = (total + ways[c]) % mod;
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> tags(n);
    for (int& t : tags) cin >> t;
    cout << countWays(n, tags) << '\n';
    return 0;
}
