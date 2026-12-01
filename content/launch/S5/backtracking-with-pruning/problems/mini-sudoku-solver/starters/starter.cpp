#include <bits/stdc++.h>
using namespace std;

int grid[6][6];   // 0 for an empty cell, else the digit 1..6
int rowUsed[6], colUsed[6], boxUsed[6];  // bit d set when digit d is already in that row / column / box

// Boxes are 2 rows by 3 columns.
int boxOf(int r, int c) {
    // TODO: your code here
    return 0;
}

// left empty cells remain. Fill them all so that every row, column and box has 1..6 once.
// Return true when the grid is complete (it is then left filled in).
bool fillGrid(int left) {
    // TODO: your code here
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
