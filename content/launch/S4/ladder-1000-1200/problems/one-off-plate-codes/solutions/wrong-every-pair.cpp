#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: compares every pair of codes, stopping a pair at its 2nd
// difference. That is n * (n - 1) / 2 pairs, about 5 * 10^9 for 10^5 codes.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    cin >> n >> L;
    vector<string> codes(n);
    for (auto& c : codes) cin >> c;
    long long ans = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) {
            int diff = 0;
            for (int p = 0; p < L && diff < 2; p++)
                if (codes[i][p] != codes[j][p]) diff++;
            if (diff == 1) ans++;
        }
    cout << ans << "\n";
    return 0;
}
