#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long s;
        cin >> n >> s;
        vector<long long> a(n);
        for (auto& x : a) cin >> x;
        sort(a.begin(), a.end());
        int lo = 0, hi = n - 1;
        long long boats = 0;
        while (lo < hi) {
            if (a[lo] + a[hi] >= s) {
                // The weakest rower left can sit with the strongest: send them together.
                boats++;                                                       // viz: pair
                lo++;
                hi--;
            } else {
                // Even the strongest rower left is not enough for a[lo]: a[lo] stays ashore.
                lo++;                                                          // viz: skip
            }
        }
        out += to_string(boats) + "\n";                                        // viz: answer
    }
    cout << out;
    return 0;
}
