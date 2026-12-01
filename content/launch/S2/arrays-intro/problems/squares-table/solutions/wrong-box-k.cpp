#include <bits/stdc++.h>
using namespace std;

void fillSquares(vector<long long>& sq) {
    int n = sq.size();
    for (int i = 0; i < n; i++) {
        long long side = i + 1;
        sq[i] = side * side;
    }
}

// Wrong: returns box k, but block k lives in box k - 1. Block 3 prints 16 instead of 9,
// and block n reads past the end of the array.
long long kthSquare(const vector<long long>& sq, int k) {
    return sq[k];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> sq(n);
    fillSquares(sq);
    for (int p = 0; p < q; p++) {
        int k;
        cin >> k;
        cout << kthSquare(sq, k) << '\n';
    }
    return 0;
}
