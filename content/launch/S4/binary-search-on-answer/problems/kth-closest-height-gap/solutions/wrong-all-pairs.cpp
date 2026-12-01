#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: looks at every pair i < j and tallies its gap (gaps are at most 10^6), then
// walks the tally up to the k-th gap. That is O(n^2): about 5 * 10^9 pairs for 10^5 poles.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> h(n);
    for (auto& v : h) cin >> v;
    vector<long long> tally(1000001, 0);
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) tally[abs(h[i] - h[j])]++;
    long long seen = 0;
    int ans = 0;
    for (int g = 0; g <= 1000000; g++) {
        seen += tally[g];
        if (seen >= k) {
            ans = g;
            break;
        }
    }
    cout << ans << '\n';
    return 0;
}
