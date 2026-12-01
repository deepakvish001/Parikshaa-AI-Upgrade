#include <bits/stdc++.h>
using namespace std;

// Mistake: stops scanning a row at its first matching column (break), so it counts rows that
// have a match, not cells. A row that matches 3 columns adds 1 instead of 3.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> row(n, 0), col(m, 0);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) {
            long long x;
            cin >> x;
            row[i] += x;
            col[j] += x;
        }
    long long count = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++)
            if (row[i] == col[j]) {
                count++;
                break;
            }
    cout << count << "\n";
    return 0;
}
