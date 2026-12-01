#include <bits/stdc++.h>
using namespace std;

// Checks every piece s[i..j] with 2 pointers: about n^3 / 12 letter pairs when most pieces are mirrors.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    int bestLen = 0, bestStart = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i; j < n; j++) {
            int a = i, b = j;
            while (a < b && s[a] == s[b]) { a++; b--; }
            bool mirror = a >= b;
            if (mirror && j - i + 1 > bestLen) { bestLen = j - i + 1; bestStart = i; }
        }
    }
    cout << bestLen << '\n' << s.substr(bestStart, bestLen) << '\n';
    return 0;
}
