#include <bits/stdc++.h>
using namespace std;

// Mistake: believes a palindrome needs every count even, so any odd count prints -1.
// "aba" (a = 2, b = 1) is a palindrome, so odd totals with 1 odd letter are wrongly refused.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long c[26];
        bool anyOdd = false;
        for (int i = 0; i < 26; i++) {
            cin >> c[i];
            if (c[i] % 2 == 1) anyOdd = true;
        }
        if (anyOdd) {
            out += "-1\n";
            continue;
        }
        string left;
        for (int i = 0; i < 26; i++) left.append(c[i] / 2, char('a' + i));
        string right(left.rbegin(), left.rend());
        out += left + right + "\n";
    }
    cout << out;
    return 0;
}
