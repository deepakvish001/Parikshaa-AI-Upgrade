#include <bits/stdc++.h>
using namespace std;

// Mistake: the line totals live in global arrays that are filled once and never cleared, so the
// second test case starts with the totals of the first grid still inside.
long long a[100005];
long long slash_tot[200005], back_tot[200005];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, m;
        cin >> n >> m;
        for (int k = 0; k < n * m; k++) cin >> a[k];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) {
                slash_tot[i + j] += a[i * m + j];
                back_tot[i - j + m - 1] += a[i * m + j];
            }
        long long best = -1;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++)
                best = max(best, slash_tot[i + j] + back_tot[i - j + m - 1] - a[i * m + j]);
        cout << best << "\n";
    }
    return 0;
}
