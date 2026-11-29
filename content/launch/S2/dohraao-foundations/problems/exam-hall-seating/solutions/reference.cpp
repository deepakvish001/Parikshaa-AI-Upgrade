#include <bits/stdc++.h>
using namespace std;

// Side-by-side pairs in one row: seats j and j + 1 both taken.
int rowPairs(const string& row) {
    int pairs = 0;
    for (int j = 0; j + 1 < (int)row.size(); j++)
        if (row[j] == 'S' && row[j + 1] == 'S') pairs++;
    return pairs;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<string> hall(r);
    for (int i = 0; i < r; i++) cin >> hall[i];
    long long total = 0;
    int bestRow = 1, bestPairs = -1;
    for (int i = 0; i < r; i++) {
        int p = rowPairs(hall[i]);
        total += p;  // viz: row
        if (p > bestPairs) {  // strict >, so the first row wins a tie
            bestPairs = p;
            bestRow = i + 1;  // viz: best
        }
    }
    cout << total << ' ' << bestRow << '\n';
    return 0;
}
