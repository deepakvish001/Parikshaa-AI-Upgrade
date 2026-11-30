#include <bits/stdc++.h>
using namespace std;

// Wrong: counts how many different letters are short, not how many stickers are missing in total.
// "bubble tea" is short of 2 b and 1 u: it prints NO 2 instead of NO 3.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string stock, line;
    getline(cin, stock);
    int have[26] = {0};
    for (char c : stock) have[c - 'a']++;
    int t;
    cin >> t;
    getline(cin, line);
    string out;
    for (int k = 0; k < t; k++) {
        getline(cin, line);
        int need[26] = {0};
        for (char c : line)
            if (c != ' ') need[c - 'a']++;
        int shortLetters = 0;
        for (int i = 0; i < 26; i++)
            if (need[i] > have[i]) shortLetters++;
        out += (shortLetters == 0) ? string("YES") : "NO " + to_string(shortLetters);
        out += '\n';
    }
    cout << out;
    return 0;
}
