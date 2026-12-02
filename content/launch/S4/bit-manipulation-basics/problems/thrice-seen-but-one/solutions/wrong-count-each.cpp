#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for each slip, scan the whole pile and count how many slips carry the same
// amount; stop at the first amount seen once. O(n^2): about 10^10 comparisons for n = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int i = 0; i < n; i++) {
        int c = 0;
        for (int j = 0; j < n; j++)
            if (a[j] == a[i]) c++;
        if (c == 1) {
            cout << a[i] << "\n";
            return 0;
        }
    }
    return 0;
}
