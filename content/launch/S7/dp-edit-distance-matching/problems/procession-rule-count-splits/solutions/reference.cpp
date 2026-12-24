#include <bits/stdc++.h>
using namespace std;

int countSplits(const string& p, const string& s) {
    const int mod = 1000000007;
    int m = s.size(), full = 0;
    vector<int> row(m + 1, 0);
    row[0] = 1;
    for (char c : p) {
        vector<int> next_row(m + 1, 0);
        if (c == '*') {
            int total = 0;
            for (int j = 0; j <= m; j++) {
                total = (total + row[j]) % mod;
                next_row[j] = total;
            }
        } else {
            for (int j = 1; j <= m; j++)
                if (c == '?' || c == s[j - 1]) next_row[j] = row[j - 1];
        }
        row = next_row;
        full = row[m];  // viz: block
    }
    return full;
}

int main() {
    string p, s;
    cin >> p >> s;
    cout << countSplits(p, s) << '\n';
    return 0;
}
