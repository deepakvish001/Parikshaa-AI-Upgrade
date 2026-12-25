#include <bits/stdc++.h>
using namespace std;

bool fits(const string& p, const string& s) {
    int n = s.size();
    vector<char> row(n + 1, 0);
    row[0] = 1;
    for (char c : p) {
        if (c == '*') {
            for (int j = 1; j <= n; j++) row[j] |= row[j - 1];
        } else {
            for (int j = n; j > 0; j--) row[j] = row[j - 1] && (c == '?' || c == s[j - 1]);
            row[0] = 0;
        }
    }
    return row[n];
}
int countFits(const string& p, const vector<string>& labels) {
    int total = 0;
    for (const string& label : labels) {
        total += fits(p, label);  // viz: label
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string p;
    int k;
    cin >> p >> k;
    vector<string> labels(k);
    for (string& label : labels) cin >> label;
    cout << countFits(p, labels) << '\n';
    return 0;
}
