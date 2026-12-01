#include <bits/stdc++.h>
using namespace std;

long long minRedrawTime(const string& s, long long a, long long b) {
    // An odd number of brackets can never be balanced.
    if (s.size() % 2 == 1) return -1;
    // All brackets look alike, so the stack of open brackets only needs its size.
    long long waiting = 0;  // '(' on the stack, still waiting for a partner
    long long lonely = 0;   // ')' that came when the stack was empty
    for (char ch : s) {
        if (ch == '(') {
            waiting++;  // viz: open
        } else if (waiting > 0) {
            waiting--;  // viz: match
        } else {
            lonely++;  // viz: lonely
        }
    }
    // Left over: ")))...(((" . Half of each group is redrawn, rounded up. Up to 4 * 10^14: 64 bits.
    return b * ((lonely + 1) / 2) + a * ((waiting + 1) / 2);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long a, b;
        string s;
        cin >> a >> b >> s;
        out += to_string(minRedrawTime(s, a, b));
        out += '\n';
    }
    cout << out;
    return 0;
}
