#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);   // a[0..n-1]
    for (auto &x : a) cin >> x;
    long long best = 0;   // TODO: the largest score a[l] - a[l+1] + a[l+2] - ... of a block l..r
    cout << best << '\n';
    return 0;
}
