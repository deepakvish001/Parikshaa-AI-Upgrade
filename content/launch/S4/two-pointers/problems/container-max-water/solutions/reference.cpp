#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> h(n);   // h[0..n-1]: pole 1 is h[0]
    for (auto& x : h) cin >> x;
    int l = 0, r = n - 1;   // the 2 fingers start at the first and the last pole
    long long best = 0;
    while (l < r) {
        long long area = (long long)(r - l) * min(h[l], h[r]);
        best = max(best, area);   // viz: area
        if (h[l] < h[r]) {
            l++;   // viz: move-left
        } else {
            r--;   // viz: move-right
        }
    }
    cout << best << '\n';
    return 0;
}
