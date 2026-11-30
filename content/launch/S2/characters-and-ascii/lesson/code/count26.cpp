#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;                       // one word of lowercase letters
    int cnt[26] = {0};              // cnt[0] for 'a' ... cnt[25] for 'z'
    for (char c : s) cnt[c - 'a']++;
    for (int i = 0; i < 26; i++)
        if (cnt[i] > 0) cout << (char)('a' + i) << ' ' << cnt[i] << '\n';
    return 0;
}
