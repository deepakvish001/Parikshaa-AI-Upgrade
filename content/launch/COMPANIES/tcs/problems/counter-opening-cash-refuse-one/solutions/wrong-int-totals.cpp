#include <bits/stdc++.h>
using namespace std;

// a holds the requests in order. Return the smallest opening cash.
long long openingCash(const vector<int>& a) {
    int n = a.size();
    vector<int> small(n + 1, 0);
    for (int i = 0; i < n; i++) small[i + 1] = (int)((unsigned)small[i] + (unsigned)a[i]);
    vector<long long> total(small.begin(), small.end());
    vector<long long> after = total;
    for (int i = n - 1; i >= 0; i--) after[i] = min(after[i], after[i + 1]);
    long long best = after[0], before = 0;
    for (int i = 1; i <= n; i++) {
        if (a[i - 1] < 0) best = max(best, min(before, after[i] - a[i - 1]));
        before = min(before, total[i]);  // viz: step
    }
    return -best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << openingCash(a) << '\n';
    return 0;
}
