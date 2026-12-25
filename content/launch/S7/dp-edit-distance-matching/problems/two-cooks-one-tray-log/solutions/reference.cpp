#include <bits/stdc++.h>
using namespace std;

int fewestWrong(const string& a, const string& b, const string& c) {
    int m = b.size(), done = 0;
    vector<int> row(m + 1, 0);
    for (int j = 1; j <= m; j++) row[j] = row[j - 1] + (b[j - 1] != c[j - 1]);
    for (int i = 1; i <= (int)a.size(); i++) {
        row[0] += a[i - 1] != c[i - 1];
        for (int j = 1; j <= m; j++) {
            char z = c[i + j - 1];
            row[j] = min(row[j] + (a[i - 1] != z), row[j - 1] + (b[j - 1] != z));
        }
        done = row[m];  // viz: row
    }
    return done;
}

int main() {
    string a, b, c;
    cin >> a >> b >> c;
    cout << fewestWrong(a, b, c) << '\n';
    return 0;
}
