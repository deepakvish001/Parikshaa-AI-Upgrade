#include <bits/stdc++.h>
using namespace std;

bool repeatsWith(const string& s, int p) {
    for (int i = 0; i < (int)s.size(); i++)
        if (s[i] != s[i % p]) return false;
    return true;
}

// Wrong: tries the block lengths from n - 1 DOWN to 1 and returns the first one that works,
// which is the LARGEST proper block: "aaaa" gives 2 instead of 1.
int smallestBlock(const string& s) {
    int n = (int)s.size();
    for (int p = n - 1; p >= 1; p--) {
        if (n % p == 0 && repeatsWith(s, p)) return p;
    }
    return n;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string s;
        cin >> s;
        cout << smallestBlock(s) << '\n';
    }
    return 0;
}
