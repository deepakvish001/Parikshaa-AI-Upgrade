#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries k = 1, 2, 3, ... and scans all the labels for each k. When the answer is
// near n + 1 that is about n * n / 2 = 5 * 10^9 comparisons for n = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int k = 1;
    while (true) {
        bool found = false;
        for (int i = 0; i < n; i++) {
            if (a[i] == k) {
                found = true;
                break;
            }
        }
        if (!found) break;
        k++;
    }
    cout << k << '\n';
    return 0;
}
