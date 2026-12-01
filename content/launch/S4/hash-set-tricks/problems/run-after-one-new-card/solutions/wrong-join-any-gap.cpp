#include <bits/stdc++.h>
using namespace std;

// Bug: sorts, finds the chains, and joins every chain with the one before it, whatever the gap.
// One new card can fill only 1 missing number; a gap of 2 or more missing numbers cannot be joined.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    sort(a.begin(), a.end());
    int best = 0, prevLen = 0;
    int i = 0;
    while (i < n) {
        long long start = a[i], end = a[i];
        int j = i + 1;
        while (j < n && (a[j] == end || a[j] == end + 1)) end = a[j++];
        int len = (int)(end - start + 1);
        int cand = len + 1;
        if (prevLen > 0) cand = prevLen + 1 + len;
        best = max(best, cand);
        prevLen = len;
        i = j;
    }
    cout << best << "\n";
    return 0;
}
