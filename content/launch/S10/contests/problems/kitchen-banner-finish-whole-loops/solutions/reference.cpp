#include <bits/stdc++.h>
using namespace std;

int lettersLeft(const string& s) {
    int n = s.size();
    vector<int> pi(n, 0);
    for (int i = 1; i < n; i++) {
        int j = pi[i - 1];
        while (j > 0 && s[i] != s[j]) j = pi[j - 1];
        if (s[i] == s[j]) j++;
        pi[i] = j;  // viz: fill
    }
    long long best = n;
    int border = pi[n - 1];
    while (true) {
        long long p = n - border;
        long long copies = max(2LL, (n + p - 1) / p);
        best = min(best, p * copies - n);
        if (border == 0) break;
        border = pi[border - 1];
    }
    return (int)best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    cout << lettersLeft(s) << '\n';
    return 0;
}
