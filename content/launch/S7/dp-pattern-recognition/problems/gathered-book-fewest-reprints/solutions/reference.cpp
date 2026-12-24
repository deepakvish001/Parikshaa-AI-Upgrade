#include <bits/stdc++.h>
using namespace std;

int fewestReprints(const string& a, const string& b, const string& c) {
    int n = a.size(), m = b.size();
    vector<int> row(m + 1, 0);
    for (int i = 0; i <= n; i++) {
        for (int j = 0; j <= m; j++) {
            if (i + j == 0) continue;
            char page = c[i + j - 1];
            int fromA = i ? row[j] + (a[i - 1] != page) : 1000000000;
            int fromB = j ? row[j - 1] + (b[j - 1] != page) : 1000000000;
            row[j] = min(fromA, fromB);  // viz: page
        }
    }
    return row[m];
}

int main() {
    string a, b, c;
    cin >> a >> b >> c;
    cout << fewestReprints(a, b, c) << '\n';
    return 0;
}
