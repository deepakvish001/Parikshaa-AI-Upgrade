#include <bits/stdc++.h>
using namespace std;

// Return the fewest letters to append to t so that p appears at least k times.
long long lettersToAdd(const string& t, const string& p, int k) {
    int m = p.size();
    vector<int> pi(m, 0);
    for (int i = 1; i < m; i++) {
        int j = pi[i - 1];
        while (j && p[i] != p[j]) j = pi[j - 1];
        pi[i] = j + (p[i] == p[j]);
    }
    int matched = 0, seen = 0;
    for (char letter : t) {
        while (matched && letter != p[matched]) matched = pi[matched - 1];
        if (letter == p[matched]) matched++;
        if (matched == m) {  // viz: read
            seen++;
            matched = pi[m - 1];
        }
    }
    if (seen >= k) return 0;
    int step = m - pi[m - 1];
if (m % step) step = m;
return (m - matched) + (long long)(k - seen - 1) * step;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    string t, p;
    cin >> k >> t >> p;
    cout << lettersToAdd(t, p, k) << '\n';
    return 0;
}
