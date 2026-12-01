#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);   // a[0..n-1], the crop of each field
    for (int i = 0; i < n; i++) cin >> a[i];
    int best = 0;
    // TODO: the length of the shortest stretch of fields with at least k different crops, or -1
    cout << best << '\n';
    return 0;
}
