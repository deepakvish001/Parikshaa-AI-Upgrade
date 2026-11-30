#include <bits/stdc++.h>
using namespace std;

int n;
vector<bool> colUsed, d1, d2;   // d1 index r + c, d2 index r - c + n - 1

// Return how many ways there are to place queens in rows r..n-1.
long long countFrom(int r) {
    if (r == n) return 1;
    long long ways = 0;
    for (int c = 0; c < n; c++) {
        if (colUsed[c] || d1[r + c] || d2[r - c + n - 1]) continue;
        colUsed[c] = d1[r + c] = d2[r - c + n - 1] = true;
        ways += countFrom(r + 1);
        colUsed[c] = d1[r + c] = d2[r - c + n - 1] = false;
    }
    return ways;
}

int main() {
    cin >> n;
    colUsed.assign(n, false);
    d1.assign(2 * n - 1, false);
    d2.assign(2 * n - 1, false);
    cout << countFrom(0) << "\n";
    return 0;
}
