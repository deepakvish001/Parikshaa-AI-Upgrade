#include <bits/stdc++.h>
using namespace std;

int n;
vector<int> colOf;               // colOf[r] = the column of the queen in row r
vector<bool> colUsed, d1, d2;    // d1 index r + c, d2 index r - c + n - 1
long long solutions = 0;
bool printBoards = false;

void place(int r) {
    if (r == n) {
        solutions++;
        if (printBoards) {
            for (int i = 0; i < n; i++) {
                string row(n, '.');
                row[colOf[i]] = 'Q';
                cout << row << "\n";
            }
            cout << "\n";
        }
        return;
    }
    for (int c = 0; c < n; c++) {
        if (colUsed[c] || d1[r + c] || d2[r - c + n - 1]) continue;  // attacked: skip
        colOf[r] = c;
        colUsed[c] = d1[r + c] = d2[r - c + n - 1] = true;     // choose
        place(r + 1);                                           // explore
        colUsed[c] = d1[r + c] = d2[r - c + n - 1] = false;    // unchoose
    }
}

long long solve(int size, bool show) {
    n = size;
    printBoards = show;
    solutions = 0;
    colOf.assign(n, -1);
    colUsed.assign(n, false);
    d1.assign(2 * n - 1, false);
    d2.assign(2 * n - 1, false);
    place(0);
    return solutions;
}

int main() {
    solve(4, true);
    for (int s = 1; s <= 8; s++)
        cout << "n = " << s << ": " << solve(s, false) << " solutions\n";
    return 0;
}
