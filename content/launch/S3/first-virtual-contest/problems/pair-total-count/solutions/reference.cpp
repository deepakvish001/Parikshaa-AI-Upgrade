#include <bits/stdc++.h>
using namespace std;

// Sort, then 2 pointers. When a[l] + a[r] >= k, all of a[l..r-1] pair with a[r]: add r - l.
// The count can reach about 2 * 10^10, so it is a long long. A sum of 2 scores is at most
// 2 * 10^9, which still fits in int, but long long costs nothing.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int tc = 0; tc < t; tc++) {
        int n;
        long long k;
        cin >> n >> k;
        vector<long long> a(n);
        for (auto &x : a) cin >> x;
        sort(a.begin(), a.end());
        long long count = 0;
        int l = 0, r = n - 1;
        while (l < r) {
            if (a[l] + a[r] >= k) {
                count += r - l;                                                // viz: take
                r--;
            } else {
                l++;                                                           // viz: move
            }
        }
        out += to_string(count) + "\n";                                        // viz: answer
    }
    cout << out;
    return 0;
}
