#include <bits/stdc++.h>
using namespace std;

// Mistake: redraws half of each leftover group rounded DOWN. When both groups are odd, as in ")(",
// the last ')' and the last '(' still face the wrong way, and both must be redrawn.
long long minRedrawTime(const string& s, long long a, long long b) {
    if (s.size() % 2 == 1) return -1;
    long long waiting = 0, lonely = 0;
    for (char ch : s) {
        if (ch == '(') waiting++;
        else if (waiting > 0) waiting--;
        else lonely++;
    }
    return b * (lonely / 2) + a * (waiting / 2);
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
