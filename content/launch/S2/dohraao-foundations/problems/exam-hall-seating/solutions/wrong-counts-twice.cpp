#include <bits/stdc++.h>
using namespace std;

// Wrong: for every student it looks at the left and the right neighbour, so each pair is found from both ends and counted twice.
int main() {
    int r, c;
    cin >> r >> c;
    vector<string> hall(r);
    for (auto& row : hall) cin >> row;
    long long total = 0;
    int bestRow = 1, bestPairs = -1;
    for (int i = 0; i < r; i++) {
        int p = 0;
        for (int j = 0; j < c; j++) {
            if (hall[i][j] != 'S') continue;
            if (j > 0 && hall[i][j - 1] == 'S') p++;
            if (j + 1 < c && hall[i][j + 1] == 'S') p++;
        }
        total += p;
        if (p > bestPairs) {
            bestPairs = p;
            bestRow = i + 1;
        }
    }
    cout << total << ' ' << bestRow << '\n';
    return 0;
}
