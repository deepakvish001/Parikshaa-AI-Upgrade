#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long S;
    cin >> n >> S;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    int best = -1;      // length of the longest block with total exactly S; -1 = none yet
    int l = 0;          // the window is a[l..r]
    long long s = 0;    // s = a[l] + ... + a[r], up to 2 * 10^14
    for (int r = 0; r < n; r++) {
        s += a[r];
        while (s > S) {   // too much: drop days from the left, but only while the total is over S
            s -= a[l];
            l++;
        }
        if (s == S && l <= r && r - l + 1 > best) {
            best = r - l + 1;   // viz: match
        }
        int size = r - l + 1;   // viz: window
        (void)size;
    }
    cout << best << '\n';
    return 0;
}
