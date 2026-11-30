#include <bits/stdc++.h>
using namespace std;

// Build the number digit by digit: shift what we have one place left, then add the new digit.
long long toNumber(const string& s) {
    long long n = 0;
    for (char c : s) {
        int d = c - '0';
        n = n * 10 + d;  // viz: digit
    }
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
