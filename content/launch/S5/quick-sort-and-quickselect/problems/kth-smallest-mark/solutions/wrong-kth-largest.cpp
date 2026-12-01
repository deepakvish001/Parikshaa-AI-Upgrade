#include <bits/stdc++.h>
using namespace std;

// Wrong: puts the answer at index n - k ("the k-th from the top"), which is the k-th LARGEST.
// It is right only when the k-th smallest and the k-th largest happen to be equal.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> marks(n);
    for (int& x : marks) cin >> x;
    for (int j = 0; j < q; j++) {
        int k;
        cin >> k;
        vector<int> b = marks;
        nth_element(b.begin(), b.begin() + (n - k), b.end());
        cout << b[n - k] << "\n";
    }
    return 0;
}
