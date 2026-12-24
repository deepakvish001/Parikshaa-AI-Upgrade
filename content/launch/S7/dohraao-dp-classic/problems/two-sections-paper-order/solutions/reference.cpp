#include <bits/stdc++.h>
using namespace std;

int fewestStrikes(const string& a, const string& b) {
    int m = b.size();
    vector<int> row(m + 1, 0);
    for (char c : a) {
        vector<int> fresh(m + 1, 0);
        for (int j = 0; j < m; j++)
            fresh[j + 1] = c == b[j] ? row[j] + 1 : max(row[j + 1], fresh[j]);
        row = fresh;  // viz: paper
    }
    return (int)a.size() + m - 2 * row[m];
}

int main() {
    string a, b;
    cin >> a >> b;
    cout << fewestStrikes(a, b) << '\n';
    return 0;
}
