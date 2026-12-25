#include <bits/stdc++.h>
using namespace std;

bool fitsSlip(const string& text, const string& pattern) {
    int m = pattern.size();
    vector<char> prev(m + 1, 0), cur(m + 1, 0);
    prev[0] = 1;
    for (int j = 2; j <= m; j++) prev[j] = pattern[j - 1] == '*' && prev[j - 2];
    for (char letter : text) {
        fill(cur.begin(), cur.end(), 0);
        for (int j = 1; j <= m; j++) {
            char sign = pattern[j - 1];
            if (sign == '*') {
                char before = pattern[j - 2];
                cur[j] = cur[j - 2] || (prev[j] && (before == '.' || before == letter));
            } else {
                cur[j] = prev[j - 1] && (sign == '.' || sign == letter);
            }
        }
        prev = cur;  // viz: row
    }
    return prev[m];
}

int main() {
    string text, pattern;
    cin >> text >> pattern;
    cout << (fitsSlip(text, pattern) ? "YES" : "NO") << '\n';
    return 0;
}
