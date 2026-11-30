#include <bits/stdc++.h>
using namespace std;

// Both ends belong to the range, so both tests use <=, joined with &&.
int countInRange(const vector<int>& a, int lo, int hi) {
    int count = 0;
    for (int i = 0; i < (int)a.size(); i++) {
        if (lo <= a[i] && a[i] <= hi) {  // viz: check
            count++;  // viz: hit
        }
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
