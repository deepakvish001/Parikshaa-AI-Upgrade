#include <bits/stdc++.h>
using namespace std;

// Mistake: the swap is written by hand and reads the target index a[i] - 1 again AFTER a[i]
// has changed. So the old sheet goes to the wrong desk (often straight back to desk i), and
// the while loop never ends.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int swaps = 0;
    int i = 0;
    while (i < n) {
        if (a[i] != i + 1) {
            int tmp = a[i];
            a[i] = a[a[i] - 1];
            a[a[i] - 1] = tmp;
            swaps++;
        } else {
            i++;
        }
    }
    for (int k = 0; k < n; k++) cout << a[k] << (k + 1 < n ? ' ' : '\n');
    cout << swaps << "\n";
    return 0;
}
