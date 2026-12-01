#include <bits/stdc++.h>
using namespace std;

// Bug: the greedy is right, but there is no "s > 45" check. The loop stops when the
// digits run out, so for s = 46 it prints 123456789 (digit sum 45) instead of -1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int s;
        cin >> s;
        string digits;
        int rem = s;
        for (int d = 9; d >= 1 && rem > 0; d--) {
            int take = min(d, rem);
            digits += char('0' + take);
            rem -= take;
        }
        reverse(digits.begin(), digits.end());
        out += digits + "\n";
    }
    cout << out;
    return 0;
}
