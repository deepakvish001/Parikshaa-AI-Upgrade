#include <bits/stdc++.h>
using namespace std;

// True if s is its first p characters written again and again:
// box i must hold the same character as box i % p of the first block.
bool repeatsWith(const string& s, int p) {
    int n = (int)s.size();
    for (int i = 0; i < n; i++) {
        if (s[i] != s[i % p]) return false;
    }
    return true;
}

// Try every block length p that divides n, from the smallest. p = n always works.
int smallestBlock(const string& s) {
    int n = (int)s.size();
    for (int p = 1; p <= n; p++) {
        if (n % p == 0) {
            bool ok = repeatsWith(s, p);  // viz: try
            if (ok) return p;
        }
    }
    return n;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string s;
        cin >> s;
        int answer = smallestBlock(s);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
