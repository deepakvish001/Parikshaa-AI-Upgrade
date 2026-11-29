#include <bits/stdc++.h>
using namespace std;

// Among the codes lo..hi that appear at least once in a, return the one with the
// smallest count (the smaller code on a tie). Return -1 if none of them appears.
int rarestInRange(const vector<int>& a, int lo, int hi) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, lo, hi;
    cin >> n >> lo >> hi;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << rarestInRange(a, lo, hi) << '\n';
    return 0;
}
