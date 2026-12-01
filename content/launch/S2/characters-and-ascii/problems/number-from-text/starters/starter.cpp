#include <bits/stdc++.h>
using namespace std;

// Return the number written in s (up to 18 digits, maybe with leading zeros).
// Build it yourself with c - '0'; do not call stoll.
long long toNumber(const string& s) {
    long long n = 0;
    // TODO: your code here
    return n;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int k = 0; k < t; k++) {
        string s;
        cin >> s;
        long long n = toNumber(s);
        out += to_string(n) + ' ' + to_string(n + 1) + '\n';
    }
    cout << out;
    return 0;
}
