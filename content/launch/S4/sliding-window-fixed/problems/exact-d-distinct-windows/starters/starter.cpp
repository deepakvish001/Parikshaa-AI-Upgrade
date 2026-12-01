#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, d;
    cin >> n >> k >> d;
    vector<int> a(n);   // a[0..n-1]: song 1 is a[0]
    for (auto &x : a) cin >> x;
    long long good = 0;   // TODO: count the windows of k songs with exactly d different songs
    cout << good << '\n';
    return 0;
}
