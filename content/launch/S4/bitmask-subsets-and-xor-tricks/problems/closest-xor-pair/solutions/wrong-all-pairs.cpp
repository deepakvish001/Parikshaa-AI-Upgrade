#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every pair i < j. That is n(n - 1)/2 pairs, about 7 * 10^9
// for 1.2 * 10^5 codes and 2 * 10^10 for 2 * 10^5 codes.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int best = (1 << 30) - 1;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            best = min(best, a[i] ^ a[j]);
    cout << best << '\n';
    return 0;
}
