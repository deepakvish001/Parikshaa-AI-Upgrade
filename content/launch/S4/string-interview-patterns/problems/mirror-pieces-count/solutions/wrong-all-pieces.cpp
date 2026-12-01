#include <bits/stdc++.h>
using namespace std;

// Checks every piece s[i..j] with 2 pointers: about n^3 / 12 letter pairs when most pieces are mirrors.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i; j < n; j++) {
            int a = i, b = j;
            while (a < b && s[a] == s[b]) { a++; b--; }
            if (a >= b) total++;
        }
    }
    cout << total << '\n';
    return 0;
}
