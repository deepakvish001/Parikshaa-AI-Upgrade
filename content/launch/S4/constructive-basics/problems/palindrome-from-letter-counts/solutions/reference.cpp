#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long c[26];
        for (int i = 0; i < 26; i++) cin >> c[i];
        // A palindrome pairs position i with its mirror, so every letter is used in pairs,
        // except at most 1 letter that also takes the middle cell.
        int odds = 0, oddLetter = -1;
        for (int i = 0; i < 26; i++)
            if (c[i] % 2 == 1) { odds++; oddLetter = i; }
        if (odds > 1) {
            out += "-1\n";  // viz: impossible
            continue;
        }
        string left;
        for (int i = 0; i < 26; i++) {
            if (c[i] >= 2) {
                // c[i] / 2 copies go to the left half; the mirror gets the same number.
                left.append(c[i] / 2, char('a' + i));  // viz: half
            }
        }
        string right(left.rbegin(), left.rend());
        string mid = oddLetter >= 0 ? string(1, char('a' + oddLetter)) : string();
        out += left + mid + right + "\n";  // viz: build
    }
    cout << out;
    return 0;
}
