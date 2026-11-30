#include <bits/stdc++.h>
using namespace std;

// Bug: treats the sheet as an r x r square, so it prints exactly r new rows. With fewer
// columns than rows it prints empty lines at the end; with more it drops the last columns.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r;
    cin >> r;
    vector<vector<int>> rows(r);
    for (int i = 0; i < r; i++) {
        int length;
        cin >> length;
        rows[i].resize(length);
        for (int& x : rows[i]) cin >> x;
    }
    string out;
    for (int j = 0; j < r; j++) {
        bool first = true;
        for (int i = 0; i < r; i++) {
            if (j < (int)rows[i].size()) {
                if (!first) out += ' ';
                out += to_string(rows[i][j]);
                first = false;
            }
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
