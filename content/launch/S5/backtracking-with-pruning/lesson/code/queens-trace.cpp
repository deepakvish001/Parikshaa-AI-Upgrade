#include <bits/stdc++.h>
using namespace std;

const int n = 4;
int colOf[n];                       // -1 = no queen in this row yet
bool colUsed[n], d1[2 * n - 1], d2[2 * n - 1];
int calls = 0;

string board() {
    string s = "[";
    for (int r = 0; r < n; r++) s += (r ? ", " : "") + (colOf[r] < 0 ? string("-") : to_string(colOf[r]));
    return s + "]";
}

// Place queens in rows r..n-1. Stop at the first full board.
bool place(int r) {
    calls++;
    if (r == n) {
        cout << "solution: " << board() << "\n";
        return true;
    }
    for (int c = 0; c < n; c++) {
        if (colUsed[c] || d1[r + c] || d2[r - c + n - 1]) continue;
        colOf[r] = c;
        colUsed[c] = d1[r + c] = d2[r - c + n - 1] = true;
        cout << "row " << r << " -> col " << c << ": " << board() << "\n";
        if (place(r + 1)) return true;
        colUsed[c] = d1[r + c] = d2[r - c + n - 1] = false;
        colOf[r] = -1;
    }
    cout << "row " << r << ": no safe column, go back\n";
    return false;
}

int main() {
    for (int r = 0; r < n; r++) colOf[r] = -1;
    place(0);
    cout << "calls = " << calls << "\n";
    return 0;
}
