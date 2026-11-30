#include <bits/stdc++.h>
using namespace std;

// Wrong: decides MIRROR from the letter set alone. TOM uses only mirror letters, but it does not
// read the same backwards, so it should be NO.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    bool good[26] = {false};
    for (char c : string("AHIMOTUVWXY")) good[c - 'A'] = true;
    int t;
    cin >> t;
    string out;
    while (t--) {
        string w;
        cin >> w;
        bool letters = true;
        for (char c : w)
            if (!good[c - 'A']) letters = false;
        bool pal = true;
        for (int i = 0, j = (int)w.size() - 1; i < j; i++, j--)
            if (w[i] != w[j]) pal = false;
        if (letters) out += "MIRROR\n";
        else if (pal) out += "PALINDROME\n";
        else out += "NO\n";
    }
    cout << out;
    return 0;
}
