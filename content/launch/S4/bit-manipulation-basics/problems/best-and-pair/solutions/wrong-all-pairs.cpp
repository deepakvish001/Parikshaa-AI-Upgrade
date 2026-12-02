#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every pair i < j. O(n^2): about 2 * 10^10 pairs for n = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int best = -1;
    long long cnt = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) {
            int v = a[i] & a[j];
            if (v > best) {
                best = v;
                cnt = 1;
            } else if (v == best) {
                cnt++;
            }
        }
    cout << best << " " << cnt << "\n";
    return 0;
}
