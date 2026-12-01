#include <bits/stdc++.h>
using namespace std;

// Return a[i] + a[i + 1] + ... + a[n - 1], using recursion (no loop).
// Base case: i == n, nothing is left. Recursive case: a[i] + sumFrom(a, i + 1).
long long sumFrom(const vector<long long>& a, int i) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << sumFrom(a, 0) << '\n';
    return 0;
}
