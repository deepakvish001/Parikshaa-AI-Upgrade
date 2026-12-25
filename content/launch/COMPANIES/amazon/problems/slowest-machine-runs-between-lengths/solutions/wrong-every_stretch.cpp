#include <bits/stdc++.h>
using namespace std;
int main() {
    int n, lo, hi;
    cin >> n >> lo >> hi;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    long long total = 0;
    for (int l = 0; l < n; l++) {
        int low = INT_MAX;
        for (int r = l; r < n && r - l < hi; r++) {
            int v = *(volatile int*)&a[r];
            low = min(low, v);
            if (r - l + 1 >= lo) total += low;
        }
    }
    cout << total << endl;
}
