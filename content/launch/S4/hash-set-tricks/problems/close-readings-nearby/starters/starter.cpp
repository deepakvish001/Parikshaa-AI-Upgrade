#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long t;
    cin >> n >> k >> t;
    vector<long long> a(n + 1, 0);   // a[1..n]
    for (int i = 1; i <= n; i++) cin >> a[i];
    // TODO: find the smallest j that has an i with j - i <= k and |a[i] - a[j]| <= t,
    // and for it the largest such i. Print "i j", or -1 if there is none.
    cout << "0 0" << '\n';
    return 0;
}
