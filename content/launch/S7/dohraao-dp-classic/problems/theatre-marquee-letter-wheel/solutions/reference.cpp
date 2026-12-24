#include <bits/stdc++.h>
using namespace std;

int cheapestBoard(int K, const string& a, const string& b) {
    int m = b.size();
    vector<int> row(m + 1);
    for (int j = 0; j <= m; j++) row[j] = j * K;
    for (int i = 1; i <= (int)a.size(); i++) {
        vector<int> fresh(m + 1, i * K);
        for (int j = 0; j < m; j++) {
            int d = abs(a[i - 1] - b[j]);
            fresh[j + 1] = min(row[j] + min(d, 26 - d), min(row[j + 1], fresh[j]) + K);
        }
        row = fresh;  // viz: tile
    }
    return row[m];
}

int main() {
    int K;
    string a, b;
    cin >> K >> a >> b;
    cout << cheapestBoard(K, a, b) << '\n';
    return 0;
}
