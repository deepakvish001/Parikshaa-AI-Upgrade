#include <bits/stdc++.h>
using namespace std;

// Mistake: uses the sweet number itself as an index into a count array of 100001 cells.
// Sweet numbers go up to 10^9, so cnt[x] reads and writes far outside the array
// (undefined behaviour: a crash or garbage counts).
int cnt[100001];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    set<int> all(a.begin(), a.end());
    int k = all.size();
    int have = 0, bestLen = n + 1, bestL = 0, l = 0;
    for (int r = 0; r < n; r++) {
        if (cnt[a[r]]++ == 0) have++;
        while (have == k) {
            if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
            if (--cnt[a[l]] == 0) have--;
            l++;
        }
    }
    cout << bestL + 1 << ' ' << bestL + bestLen << '\n';
    return 0;
}
