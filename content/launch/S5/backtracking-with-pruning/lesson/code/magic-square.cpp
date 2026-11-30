#include <bits/stdc++.h>
using namespace std;

// Cells 0..8, row by row. The 8 lines that must each add up to 15.
const int LINES[8][3] = {{0, 1, 2}, {3, 4, 5}, {6, 7, 8}, {0, 3, 6},
                         {1, 4, 7}, {2, 5, 8}, {0, 4, 8}, {2, 4, 6}};
int cell[9];
bool used[10];
long long calls, squares;
string first;

// Every line that ends at cell k is now full: does each one add up to 15?
bool linesOk(int k) {
    for (auto& L : LINES)
        if (L[2] == k && cell[L[0]] + cell[L[1]] + cell[L[2]] != 15) return false;
    return true;
}

void fill(int k, bool prune) {
    calls++;
    if (k == 9) {
        if (!prune)                                  // no pruning: check all 8 lines now
            for (int j = 0; j < 9; j++)
                if (!linesOk(j)) return;
        squares++;
        if (first.empty())
            for (int j = 0; j < 9; j++) first += char('0' + cell[j]);
        return;
    }
    for (int d = 1; d <= 9; d++) {
        if (used[d]) continue;
        cell[k] = d;
        if (prune && !linesOk(k)) continue;          // a full line is wrong: cut here
        used[d] = true;                              // choose
        fill(k + 1, prune);                          // explore
        used[d] = false;                             // unchoose
    }
}

int main() {
    for (int p = 0; p <= 1; p++) {
        calls = squares = 0;
        first = "";
        fill(0, p == 1);
        cout << (p ? "check each line when it is full: " : "check only at the end: ")
             << squares << " squares, " << calls << " calls\n";
    }
    cout << "first square: " << first.substr(0, 3) << " " << first.substr(3, 3) << " " << first.substr(6, 3) << "\n";
    return 0;
}
