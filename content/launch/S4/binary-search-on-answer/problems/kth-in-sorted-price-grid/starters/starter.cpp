#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> s(n), d(n);   // s[i]: base price of row i, d[i]: price of 1 extra night (0-based)
    for (int i = 0; i < n; i++) cin >> s[i] >> d[i];
    // TODO: print the k-th smallest of the n * n prices s[i] + j * d[i] (j = 0 .. n - 1)
    cout << 0 << '\n';
    return 0;
}
