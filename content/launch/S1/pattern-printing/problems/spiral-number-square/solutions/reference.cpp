#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                 // viz: read-n
    for (int i = 1; i <= n; i++) {
        string row = "";
        for (int j = 1; j <= n; j++) {
            int k = min(min(i, j), min(n + 1 - i, n + 1 - j));
            int lo = k;
            int hi = n + 1 - k;
            int m = n - 2 * (k - 1);
            int s = n * n - m * m + 1;        // viz: ring
            int v;
            if (i == lo) {
                v = s + (j - lo);
            } else if (j == hi) {
                v = s + (m - 1) + (i - lo);
            } else if (i == hi) {
                v = s + 2 * (m - 1) + (hi - j);
            } else {
                v = s + 3 * (m - 1) + (hi - i);
            }
            if (j > 1) row += ' ';            // viz: value
            row += to_string(v);
        }
        cout << row << "\n";                  // viz: row
    }
    return 0;
}
