#include <bits/stdc++.h>
using namespace std;

// Bug: for every scan j, looks back at up to k earlier scans one by one. Each answer is right, but
// with k = n = 10^5 and no repeat that is about 5 * 10^9 comparisons.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    for (int j = 1; j < n; j++) {
        for (int i = j - 1; i >= 0 && j - i <= k; i--) {
            if (a[i] == a[j]) {
                cout << "YES\n" << i + 1 << ' ' << j + 1 << '\n';
                return 0;
            }
        }
    }
    cout << "NO\n";
    return 0;
}
