#include <bits/stdc++.h>
using namespace std;

// Rows 0 .. r - 1 already have a queen: colOf[i] is its column, and colUsed, d1 (index r + c) and
// d2 (index r - c + n - 1) mark the columns and diagonals they attack.
// Try every safe column c in row r, from left to right. When every row has a queen, copy colOf into
// first if first is still empty.
// Return how many boards this call finds.
int placeQueens(int r, int n, vector<int>& colOf, vector<bool>& colUsed, vector<bool>& d1, vector<bool>& d2,
                vector<int>& first) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
