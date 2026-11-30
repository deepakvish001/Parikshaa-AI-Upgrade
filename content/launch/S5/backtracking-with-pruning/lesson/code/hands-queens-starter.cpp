#include <bits/stdc++.h>
using namespace std;

int n;
vector<bool> colUsed, d1, d2;   // d1 index r + c, d2 index r - c + n - 1

// Return how many ways there are to place queens in rows r..n-1.
long long countFrom(int r) {
    // TODO: your code here
    return 0;
}

int main() {
    cin >> n;
    colUsed.assign(n, false);
    d1.assign(2 * n - 1, false);
    d2.assign(2 * n - 1, false);
    cout << countFrom(0) << "\n";
    return 0;
}
