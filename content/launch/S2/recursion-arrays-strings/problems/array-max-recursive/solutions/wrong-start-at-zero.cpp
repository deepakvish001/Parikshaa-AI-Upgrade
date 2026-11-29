#include <bits/stdc++.h>
using namespace std;

// Wrong: the base case says "the largest of nothing is 0". When every reading is
// negative, 0 wins, and no index holds 0, so it prints "0 -1".
long long maxFrom(const vector<long long>& a, int i) {
    if (i == (int)a.size()) return 0;
    long long rest = maxFrom(a, i + 1);
    return a[i] > rest ? a[i] : rest;
}

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    long long best = maxFrom(a, 0);
    int idx = -1;
    for (int k = n - 1; k >= 0; k--)
        if (a[k] == best) idx = k;
    cout << best << ' ' << idx << '\n';
    return 0;
}
