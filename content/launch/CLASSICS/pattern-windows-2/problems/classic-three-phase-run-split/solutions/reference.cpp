#include <bits/stdc++.h>
using namespace std;

// runs has one number per over. Return the number of good ways.
long long countCuts(const vector<int>& runs) {
    int n = runs.size();
    vector<int> p(n + 1, 0);
    for (int k = 0; k < n; k++) p[k + 1] = p[k] + runs[k];
    long long total = 0;
    int lo = 0, hi = 0;
    for (int i = 1; i < n - 1; i++) {
        lo = std::max(lo, i + 1);
        while (lo < n && p[lo] < 2 * p[i]) lo++;
        hi = std::max(hi, lo);
        while (hi < n && 2 * p[hi] <= p[n] + p[i]) hi++;
        total += hi - lo;  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> runs(n);
    for (int& x : runs) cin >> x;
    cout << countCuts(runs) << '\n';
    return 0;
}
