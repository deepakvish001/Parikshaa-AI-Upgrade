#include <bits/stdc++.h>
using namespace std;

const int DI[4] = {-1, 1, 0, 0};  // up, down, left, right: side neighbours only
const int DJ[4] = {0, 0, -1, 1};

// Can word[k..] be traced starting at cell (i, j)? Cells on the trail so far hold '#'.
// Mark (i, j) with '#' before you go to a neighbour, and put its letter back afterwards.
bool traceFrom(vector<string>& grid, const string& word, int k, int i, int j) {
    // TODO: your code here
    return false;
}

// have[x] is how many times letter 'a' + x is in the grid. Try every start cell with traceFrom.
bool hasTrail(vector<string>& grid, const string& word, const array<int, 26>& have) {
    // TODO: your code here
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
