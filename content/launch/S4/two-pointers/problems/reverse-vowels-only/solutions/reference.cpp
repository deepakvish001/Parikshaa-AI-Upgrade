#include <bits/stdc++.h>
using namespace std;

bool isVowel(char c) {
    // Both cases count: 'A' and 'a' are vowels, 'y' is not.
    switch (c) {
        case 'a': case 'e': case 'i': case 'o': case 'u':
        case 'A': case 'E': case 'I': case 'O': case 'U':
            return true;
        default:
            return false;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    // l walks right from the start, r walks left from the end. Each pair of vowels they stop on swaps.
    int l = 0, r = n - 1;
    while (l < r) {
        if (!isVowel(s[l])) {
            l++;  // viz: skip-left
        } else if (!isVowel(s[r])) {
            r--;  // viz: skip-right
        } else {
            swap(s[l], s[r]);  // viz: swap
            l++;
            r--;
        }
    }
    cout << s << "\n";
    return 0;
}
