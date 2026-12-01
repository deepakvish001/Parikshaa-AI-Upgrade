#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n + 1, 0);   // a[1..n]
    for (int i = 1; i <= n; i++) cin >> a[i];
    // TODO: find the stretch with total k that ends first (the shortest one for that end)
    // and print "l r", or -1 if there is none
    cout << -1 << "\n";
    return 0;
}
