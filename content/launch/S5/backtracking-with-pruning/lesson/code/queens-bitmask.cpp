#include <bits/stdc++.h>
using namespace std;

int n, full;
long long solutions;

// cols, left, right: bit c is 1 when column c is attacked in this row.
void place(int cols, int left, int right) {
    if (cols == full) {                    // every column has a queen
        solutions++;
        return;
    }
    int safe = full & ~(cols | left | right);   // safe columns, all at once: O(1)
    while (safe) {
        int bit = safe & -safe;            // lowest safe column
        safe -= bit;
        place(cols | bit, ((left | bit) << 1) & full, (right | bit) >> 1);
    }
}

int main() {
    for (n = 1; n <= 12; n++) {
        full = (1 << n) - 1;
        solutions = 0;
        place(0, 0, 0);
        cout << "n = " << n << ": " << solutions << "\n";
    }
    cout << "lowest bit of 12 is column " << __builtin_ctz(12) << "\n";
    return 0;
}
