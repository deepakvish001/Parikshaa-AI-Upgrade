#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    int cnt[26] = {0};
    for (char c : s) cnt[c - 'a']++;
    for (int i = 0; i < 26; i++) {
        // Wrong: 'a' + i is an int, so cout prints 97, 98, ... instead of the letter.
        if (cnt[i] > 0) cout << 'a' + i << ' ' << cnt[i] << '\n';
    }
    return 0;
}
