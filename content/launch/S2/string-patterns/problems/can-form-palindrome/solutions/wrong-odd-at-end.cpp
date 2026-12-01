#include <bits/stdc++.h>
using namespace std;

// Wrong: builds the halves correctly but puts the odd letter at the END instead of the middle,
// so "nitin" gives in + ni + t = innit, which is not a palindrome.
string smallestPalindrome(const string& w) {
    int cnt[26] = {0};
    for (char ch : w) cnt[ch - 'a']++;
    int odd = 0;
    for (int c = 0; c < 26; c++) if (cnt[c] % 2 == 1) odd++;
    if (odd > 1) return "";
    string left, mid;
    for (int c = 0; c < 26; c++) {
        if (cnt[c] % 2 == 1) mid = string(1, (char)('a' + c));
        left.append(cnt[c] / 2, (char)('a' + c));
    }
    string right(left.rbegin(), left.rend());
    return left + right + mid;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string w;
        cin >> w;
        string p = smallestPalindrome(w);
        if (p.empty()) cout << "NO\n";
        else cout << "YES " << p << '\n';
    }
    return 0;
}
