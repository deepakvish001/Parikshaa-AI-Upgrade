#include <bits/stdc++.h>
using namespace std;

bool isAnagram(const string& a, const string& b) {
    // Different lengths can never be anagrams.
    if (a.size() != b.size()) return false;
    // One box per letter: + for every letter of a, - for every letter of b.
    int cnt[26] = {0};
    for (char c : a) {
        int pos = c - 'a';
        cnt[pos]++;  // viz: up
    }
    for (char c : b) {
        int pos = c - 'a';
        cnt[pos]--;  // viz: down
    }
    // Anagrams exactly when every box is back to 0.
    for (int k = 0; k < 26; k++) {
        if (cnt[k] != 0) return false;
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string a, b;
        cin >> a >> b;
        out += isAnagram(a, b) ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
