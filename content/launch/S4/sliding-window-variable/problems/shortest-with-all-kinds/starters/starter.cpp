#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // TODO: find the shortest block of stalls l..r (1-based) that sells every sweet of the row,
    // the leftmost one on a tie
    int l = 0, r = 0;
    cout << l << ' ' << r << '\n';
    return 0;
}
