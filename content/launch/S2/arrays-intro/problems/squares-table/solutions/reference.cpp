#include <bits/stdc++.h>
using namespace std;

// Box i is block i + 1, which has (i + 1) * (i + 1) students. 10^5 squared is 10^10,
// more than a 32-bit int can hold, so the side and the boxes are long long.
void fillSquares(vector<long long>& sq) {
    int n = sq.size();
    for (int i = 0; i < n; i++) {
        long long side = i + 1;
        sq[i] = side * side;  // viz: fill
    }
}

// Block k (counted from 1) lives in box k - 1.
long long kthSquare(const vector<long long>& sq, int k) {
    return sq[k - 1];  // viz: ask
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> sq(n);
    fillSquares(sq);
    string out;
    for (int p = 0; p < q; p++) {
        int k;
        cin >> k;
        out += to_string(kthSquare(sq, k));
        out += '\n';
    }
    cout << out;
    return 0;
}
