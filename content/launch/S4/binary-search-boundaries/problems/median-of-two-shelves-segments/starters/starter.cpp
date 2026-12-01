#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> A(n), B(m);   // the 2 shelves, sorted prices
    for (auto& x : A) cin >> x;
    for (auto& x : B) cin >> x;
    for (int t = 0; t < q; t++) {
        int l1, r1, l2, r2;
        cin >> l1 >> r1 >> l2 >> r2;
        // TODO: the lower middle price of A[l1..r1] and B[l2..r2] together, and how many packets have it
        cout << 0 << ' ' << 0 << '\n';
    }
    return 0;
}
