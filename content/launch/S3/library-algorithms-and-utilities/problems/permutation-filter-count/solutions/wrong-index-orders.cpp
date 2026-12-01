#include <bits/stdc++.h>
using namespace std;

// WRONG: walks all n! orders of the box POSITIONS 0..n-1, not the different rows of prices.
// 2 boxes with the same price give the same row twice, so the count is too big.
int main() {
    int n, d;
    cin >> n >> d;
    vector<int> a(n), idx(n);
    for (auto &x : a) cin >> x;
    iota(idx.begin(), idx.end(), 0);
    int count = 0;
    vector<int> best;
    do {
        vector<int> row(n);
        for (int i = 0; i < n; i++) row[i] = a[idx[i]];
        bool ok = true;
        for (int i = 0; i + 1 < n; i++)
            if (abs(row[i] - row[i + 1]) < d) { ok = false; break; }
        if (ok) {
            count++;
            if (best.empty() || row < best) best = row;
        }
    } while (next_permutation(idx.begin(), idx.end()));
    cout << count << "\n";
    if (best.empty()) cout << "NONE\n";
    else for (int i = 0; i < n; i++) cout << best[i] << (i + 1 < n ? ' ' : '\n');
}
