#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: every chunk is checked with a running balance.
// With n = 2 * 10^5 that is about 2 * 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    vector<int> v(n);
    for (int i = 0; i < n; i++) {
        char ch = s[i];
        v[i] = (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') ? 1 : -1;
    }
    long long total = 0;
    for (int l = 0; l < n; l++) {
        int b = 0;
        for (int r = l; r < n; r++) {
            b += v[r];
            if (b == 0) total++;
        }
    }
    cout << total << "\n";
    return 0;
}
