#include <bits/stdc++.h>
using namespace std;

// Sum of a[i..n-1]. The array goes by reference: no copy per call.
long long sumFrom(const vector<long long>& a, int i) {
    if (i == (int)a.size()) return 0;          // nothing left
    return a[i] + sumFrom(a, i + 1);
}

// Largest of a[i..n-1], for i < n.
long long maxFrom(const vector<long long>& a, int i) {
    if (i == (int)a.size() - 1) return a[i];   // one value left
    long long rest = maxFrom(a, i + 1);
    return a[i] > rest ? a[i] : rest;
}

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << "sum " << sumFrom(a, 0) << '\n';
    cout << "max " << maxFrom(a, 0) << '\n';
    return 0;
}
