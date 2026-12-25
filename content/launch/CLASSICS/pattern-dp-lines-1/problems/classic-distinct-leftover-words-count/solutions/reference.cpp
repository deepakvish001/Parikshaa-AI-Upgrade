#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

// Return the number of different non-empty subsequences of s, modulo MOD.
long long countLeftovers(const string& s) {
    long long ends[26] = {0};
    long long total = 0;
    for (char ch : s) {
        long long fresh = (total + 1) % MOD;
        long long old = ends[ch - 'a'];
        total = (total + fresh - old + MOD) % MOD;
        ends[ch - 'a'] = fresh;  // viz: card
    }
    return total;
}

int main() {
    string s;
    cin >> s;
    cout << countLeftovers(s) << '\n';
    return 0;
}
