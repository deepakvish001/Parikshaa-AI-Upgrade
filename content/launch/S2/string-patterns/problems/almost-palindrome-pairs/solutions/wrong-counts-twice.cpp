#include <bits/stdc++.h>
using namespace std;

// Wrong: compares w[i] with w[n - 1 - i] for EVERY i from 0 to n - 1, so each differing pair
// is met twice, once from each side, and the count comes out doubled: binod gives 4, not 2.
int countChanges(const string& w) {
    int n = (int)w.size(), changes = 0;
    for (int i = 0; i < n; i++) {
        if (w[i] != w[n - 1 - i]) changes++;
    }
    return changes;
}

string fixWord(const string& w) {
    string s = w;
    for (int i = 0, j = (int)s.size() - 1; i < j; i++, j--) {
        if (s[i] != s[j]) s[i] = s[j] = min(s[i], s[j]);
    }
    return s;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string w;
        cin >> w;
        cout << countChanges(w) << " " << fixWord(w) << '\n';
    }
    return 0;
}
