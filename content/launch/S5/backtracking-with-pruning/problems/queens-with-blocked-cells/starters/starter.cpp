#include <bits/stdc++.h>
using namespace std;

int n, full;
vector<int> freeMask;  // bit c of freeMask[r] is set when cell (r, c) is '.'

// Rows 0 .. row - 1 already hold a queen each. Bit c of cols / diag1 / diag2 is set when
// column c of this row is attacked. Return how many ways rows row .. n - 1 can be finished.
// Blocked cells do not stop attacks.
long long countPlacements(int row, int cols, int diag1, int diag2) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
