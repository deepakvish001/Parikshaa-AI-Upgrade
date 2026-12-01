#include <bits/stdc++.h>
using namespace std;

// Correct but slow: the same greedy, but every press really toggles all k diyas of its block. With
// 100000 diyas per block and tens of thousands of presses that is billions of toggles.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    vector<char> d(n);
    for (int i = 0; i < n; i++) d[i] = s[i] - '0';
    long long presses = 0;
    for (int i = 0; i < n; i++) {
        if (!d[i]) {
            if (i + k > n) {
                cout << -1 << "\n";
                return 0;
            }
            for (int j = i; j < i + k; j++) d[j] ^= 1;
            presses++;
        }
    }
    cout << presses << "\n";
    return 0;
}
