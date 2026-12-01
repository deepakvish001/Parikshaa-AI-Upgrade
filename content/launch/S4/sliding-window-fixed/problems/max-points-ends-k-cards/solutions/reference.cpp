#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> p(n);
    long long total = 0;  // up to 2 * 10^14 in size, so long long
    for (auto& x : p) {
        cin >> x;
        total += x;
    }
    // The m = n - k cards Meena does NOT take always form 1 block in the middle of the row.
    // Taking the best k cards = leaving the block of m cards with the smallest sum.
    int m = n - k;
    long long win = 0;
    for (int i = 0; i < m; i++) win += p[i];
    long long low = win;  // viz: first
    // The block that ends at card i (0-based) is i - m + 1 .. i. With m = 0 every block is empty and sums to 0.
    for (int i = m; i < n; i++) {
        win += p[i] - p[i - m];  // viz: slide
        if (win < low) {
            low = win;  // viz: better
        }
    }
    cout << total - low << "\n";
    return 0;
}
