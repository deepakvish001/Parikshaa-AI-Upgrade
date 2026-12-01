#include <bits/stdc++.h>
using namespace std;

// Wrong: writes the range like in maths, lo <= a[i] <= hi. C++ reads it as (lo <= a[i]) <= hi:
// the first part is 0 or 1, so the test only asks whether 0 or 1 is <= hi.
int countInRange(const vector<int>& a, int lo, int hi) {
    int count = 0;
    for (int i = 0; i < (int)a.size(); i++) {
        if (lo <= a[i] <= hi) count++;
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int lo, hi;
    cin >> lo >> hi;
    cout << countInRange(a, lo, hi) << '\n';
    return 0;
}
