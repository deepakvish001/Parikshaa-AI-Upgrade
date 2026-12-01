#include <bits/stdc++.h>
using namespace std;

// Greedy from the biggest digit: 9, 8, 7, ... while the remainder allows it; the last
// digit taken is the remainder itself. Printed smallest digit first.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int s;
        cin >> s;
        if (s > 45) {  // 9 + 8 + ... + 1 = 45 is the most that different digits can give
            out += "-1\n";
            continue;
        }
        string digits;
        int rem = s, d = 9;
        while (rem > 0) {
            int take = min(d, rem);
            digits += char('0' + take);                                        // viz: take
            rem -= take;
            d--;
        }
        reverse(digits.begin(), digits.end());
        out += digits + "\n";                                                  // viz: answer
    }
    cout << out;
    return 0;
}
