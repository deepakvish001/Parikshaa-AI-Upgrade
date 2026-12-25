#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// s is the practice list, k the most equal songs in a row. Return the count modulo MOD.
long long countSets(const string& s, int k) {
    long long ends[26][10] = {};
    long long group[26] = {};
    long long total = 0;
    for (char ch : s) {
        int c = ch - 'a';
        long long first = (1 + total - group[c] + MOD) % MOD;
        long long dropped = ends[c][k - 1];
        for (int r = k - 1; r > 0; r--) ends[c][r] = ends[c][r - 1];
        ends[c][0] = first;
        long long fresh = (group[c] + first - dropped + MOD) % MOD;
        fresh = (fresh + group[c]) % MOD;
        total = (total + fresh - group[c] + MOD) % MOD;  // viz: song
        group[c] = fresh;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    cout << countSets(s, k) << '\n';
    return 0;
}
