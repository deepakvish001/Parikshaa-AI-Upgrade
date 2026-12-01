#include <bits/stdc++.h>
using namespace std;

// Bug: counts the size of the change, |b[i + 1] - b[i]|, so a rise of 5 and a fall of 5 are
// counted as the same change.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> b(n);
    for (auto &x : b) cin >> x;
    unordered_map<long long, int> cnt;
    cnt.reserve(2 * n + 1);
    for (int i = 0; i + 1 < n; i++) cnt[llabs(b[i + 1] - b[i])]++;
    long long best = 0;
    int bestCnt = 0;
    for (auto &[d, c] : cnt)
        if (c > bestCnt || (c == bestCnt && d < best)) { best = d; bestCnt = c; }
    cout << best << " " << bestCnt << "\n";
    return 0;
}
