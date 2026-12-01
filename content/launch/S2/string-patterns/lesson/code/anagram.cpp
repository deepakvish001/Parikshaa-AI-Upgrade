#include <bits/stdc++.h>
using namespace std;

// Same letters, same number of times? (lowercase words)
bool isAnagram(const string& a, const string& b) {
    if (a.size() != b.size()) return false;
    int cnt[26] = {0};
    for (char c : a) cnt[c - 'a']++;
    for (char c : b) cnt[c - 'a']--;
    for (int i = 0; i < 26; i++)
        if (cnt[i] != 0) return false;
    return true;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string a, b;
        cin >> a >> b;
        cout << a << ' ' << b << (isAnagram(a, b) ? " YES" : " NO") << '\n';
    }
    return 0;
}
