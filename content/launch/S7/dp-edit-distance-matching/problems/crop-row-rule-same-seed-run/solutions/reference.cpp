#include <bits/stdc++.h>
using namespace std;

bool followsPlan(const string& p, const string& s) {
    int m = s.size(), covered = 0;
    vector<char> row(m + 1, 0);
    row[0] = 1;
    for (char c : p) {
        vector<char> next_row(m + 1, 0);
        if (c == '*') {
            next_row[0] = row[0];
            bool run = false;
            for (int j = 1; j <= m; j++) {
                run = row[j - 1] || (run && j > 1 && s[j - 1] == s[j - 2]);
                next_row[j] = row[j] || run;
            }
        } else {
            for (int j = 1; j <= m; j++) next_row[j] = row[j - 1] && (c == '?' || c == s[j - 1]);
        }
        row = next_row;
        covered = accumulate(row.begin(), row.end(), 0);  // viz: mark
    }
    (void)covered;
    return row[m];
}

int main() {
    string p, s;
    cin >> p >> s;
    cout << (followsPlan(p, s) ? "YES" : "NO") << '\n';
    return 0;
}
