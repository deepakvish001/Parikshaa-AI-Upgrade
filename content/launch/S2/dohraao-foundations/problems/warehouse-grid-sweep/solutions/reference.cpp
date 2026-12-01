#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    // One sweep over the grid fills both kinds of totals. Box 0 is unused: rows are 1..n, columns 1..m.
    vector<long long> rowTotal(n + 1, 0), colTotal(m + 1, 0);
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            long long x;
            cin >> x;
            rowTotal[i] += x;
            colTotal[j] += x;  // viz: add
        }
    }
    int q;
    cin >> q;
    string out;
    while (q--) {
        string kind;
        int idx;
        cin >> kind >> idx;
        // Every query is now one lookup in a saved total.
        long long answer = (kind == "R") ? rowTotal[idx] : colTotal[idx];
        out += to_string(answer);  // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
