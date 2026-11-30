#include <bits/stdc++.h>
using namespace std;

int lettersToDelete(const string& a, const string& b) {
    // One box per letter: + for every letter of a, - for every letter of b.
    int cnt[26] = {0};
    for (char c : a) cnt[c - 'a']++;
    for (char c : b) cnt[c - 'a']--;
    // A box with value v means |v| copies of that letter have no partner: they must be deleted.
    int total = 0;
    for (int k = 0; k < 26; k++) {
        int d = cnt[k] < 0 ? -cnt[k] : cnt[k];
        if (d > 0) {
            total += d;  // viz: add
        }
    }
    return total;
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
        out += to_string(lettersToDelete(a, b));
        out += '\n';
    }
    cout << out;
    return 0;
}
