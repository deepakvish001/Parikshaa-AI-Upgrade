#include <bits/stdc++.h>
using namespace std;

// Fill every box i with the number of students in block i + 1, that is (i + 1) * (i + 1).
void fillSquares(vector<long long>& sq) {
    // TODO: your code here
}

// Return the number of students in block k (k is counted from 1), read from sq.
long long kthSquare(const vector<long long>& sq, int k) {
    // TODO: your code here
    return 0;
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
