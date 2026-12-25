#include <bits/stdc++.h>
using namespace std;

int main() {
    string a, b;
    cin >> a >> b;
    a.erase(unique(a.begin(), a.end()), a.end());
    b.erase(unique(b.begin(), b.end()), b.end());
    vector<int> row(b.size() + 1, 0);
    for (char x : a) {
        int diag = 0;
        for (int j = 1; j <= (int)b.size(); j++) {
            int up = row[j];
            row[j] = x == b[j - 1] ? diag + 1 : max(row[j], row[j - 1]);
            diag = up;
        }
    }
    cout << row[b.size()] << '\n';
}
