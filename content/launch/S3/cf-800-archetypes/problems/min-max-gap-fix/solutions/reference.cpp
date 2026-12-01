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
        cin >> n;
        // Values reach 2 * 10^9 in size, so a difference reaches 4 * 10^9: use long long.
        vector<long long> a(n);
        for (auto& x : a) cin >> x;
        long long best = 0;
        if (n > 2) {
            sort(a.begin(), a.end());
            // Only moving the westmost or the eastmost tent can shrink the spread.
            long long dropMin = a[n - 1] - a[1];                               // viz: drop-min
            long long dropMax = a[n - 2] - a[0];                               // viz: drop-max
            best = min(dropMin, dropMax);
        }
        out += to_string(best) + "\n";                                         // viz: answer
    }
    cout << out;
    return 0;
}
