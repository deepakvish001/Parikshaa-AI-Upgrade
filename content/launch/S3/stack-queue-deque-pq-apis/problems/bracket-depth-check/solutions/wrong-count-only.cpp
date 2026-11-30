#include <bits/stdc++.h>
using namespace std;

// Bug: no stack, only 3 counters of open brackets, 1 per kind. A closer lowers its own
// counter, and the string is "balanced" when no counter goes below 0 and all end at 0.
// That never checks the ORDER of different kinds: "([)]" gives YES 2.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string s, out;
    for (int k = 0; k < t; k++) {
        cin >> s;
        int open[3] = {0, 0, 0};
        int total = 0, depth = 0;
        bool ok = true;
        for (char c : s) {
            int kind = (c == '(' || c == ')') ? 0 : (c == '[' || c == ']') ? 1 : 2;
            if (c == '(' || c == '[' || c == '{') {
                open[kind]++;
                total++;
                depth = max(depth, total);
            } else {
                if (open[kind] == 0) { ok = false; break; }
                open[kind]--;
                total--;
            }
        }
        if (ok && total == 0) out += "YES " + to_string(depth) + '\n';
        else out += "NO\n";
    }
    cout << out;
    return 0;
}
