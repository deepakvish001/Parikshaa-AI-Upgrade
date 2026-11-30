#include <bits/stdc++.h>
using namespace std;

// s is pairs of a small letter and a number (1 to 10^9), like "r3g2b1".
// Return the k-th letter (k starts from 1) of the long word that s stands for,
// without writing that word out. k can be up to 10^14, so it is a long long.
char kthChar(const string& s, long long k) {
    // TODO: your code here
    return '?';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string s;
        long long k;
        cin >> s >> k;
        out += kthChar(s, k);
        out += '\n';
    }
    cout << out;
    return 0;
}
