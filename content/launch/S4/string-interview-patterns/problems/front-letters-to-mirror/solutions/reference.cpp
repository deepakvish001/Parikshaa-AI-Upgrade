#include <bits/stdc++.h>
using namespace std;

// Is s[0..len-1] a mirror? 2 pointers from the ends, stopping at the first mismatch.
bool mirrorPrefix(const string& s, int len) {
    int a = 0, b = len - 1;
    while (a < b && s[a] == s[b]) { a++; b--; }
    return a >= b;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    // Try the prefix lengths from n down; the first prefix that is a mirror is the longest.
    int p = 1;
    for (int L = n; L >= 1; L--) {
        bool mirror = mirrorPrefix(s, L);   // viz: check
        if (mirror) {
            p = L;
            break;
        }
    }
    string front(s.rbegin(), s.rbegin() + (n - p));   // s[p..n-1] reversed
    cout << n - p << '\n' << front << s << '\n';
    return 0;
}
