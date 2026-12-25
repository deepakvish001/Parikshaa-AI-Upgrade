#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

// Return the number of different non-empty subsequences of s, modulo MOD.
long long countLeftovers(const string& s) {
    int ends[26] = {0};
    int total = 0;
    for (char ch : s) {
        int fresh = (total + 1) % (int)MOD;
        int old = ends[ch - 'a'];
        total = (total + fresh - old + (int)MOD) % (int)MOD;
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
