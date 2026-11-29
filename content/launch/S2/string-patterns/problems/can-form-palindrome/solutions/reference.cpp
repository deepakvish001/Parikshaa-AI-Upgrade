#include <bits/stdc++.h>
using namespace std;

// Count the letters in 26 boxes. A palindrome pairs every letter with its mirror, so at
// most one letter may have an odd count (it goes in the middle). If more are odd, return "".
// The smallest palindrome puts the small letters first: the left half is a..z, each letter
// cnt / 2 times, then the odd letter, then the left half reversed.
string smallestPalindrome(const string& w) {
    int cnt[26] = {0};
    for (char ch : w) cnt[ch - 'a']++;
    int odd = 0;
    for (int c = 0; c < 26; c++) {
        if (cnt[c] % 2 == 1) odd++;
    }
    if (odd > 1) return "";
    string left, mid;
    for (int c = 0; c < 26; c++) {
        if (cnt[c] % 2 == 1) {
            mid = string(1, (char)('a' + c));  // viz: middle
        }
        int half = cnt[c] / 2;
        if (half > 0) {
            left.append(half, (char)('a' + c));  // viz: half
        }
    }
    string right(left.rbegin(), left.rend());
    return left + mid + right;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string w;
        cin >> w;
        string p = smallestPalindrome(w);
        string answer = p.empty() ? "NO" : "YES " + p;
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
