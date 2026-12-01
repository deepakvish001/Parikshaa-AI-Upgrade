#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> cols;  // cols[c]: the addend letters (0..25) in column c, counted from the right
vector<int> resultCol;     // resultCol[c]: the result letter in column c
int val[26];               // digit of each letter, -1 while unknown
bool used[10], lead[26];
vector<int> letters;       // the letters of the puzzle in alphabetical order
long long cnt;
string best;

// Work on column col (0 = the rightmost): give digits to its addend letters from index k on,
// then check its result letter and move on with the carry. At the end count a solution if carry is 0.
void solveColumn(int col, int k, int colSum, int carry) {
    // TODO: your code here
}

// Return the number of solutions; best gets the smallest digit string (letters in alphabetical order).
long long solvePuzzle(const string& puzzle) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
