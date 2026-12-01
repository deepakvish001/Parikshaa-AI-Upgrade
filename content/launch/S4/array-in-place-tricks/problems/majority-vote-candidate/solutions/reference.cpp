#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> v(n);
    for (auto& x : v) cin >> x;
    // Pass 1 (Boyer-Moore vote): pair off 2 different votes and cancel them. A candidate with
    // more than half the votes cannot be cancelled away, so if a majority exists, it survives.
    int cand = 0, count = 0;
    for (int i = 0; i < n; i++) {
        int x = v[i];
        if (count == 0) {
            cand = x;
            count = 1;  // viz: new
        } else if (x == cand) {
            count++;  // viz: same
        } else {
            count--;  // viz: other
        }
    }
    // Pass 2 (verify): the survivor is only a guess. Count its real votes.
    int votes = 0;
    for (int x : v)
        if (x == cand) votes++;
    int ans = (2LL * votes > n) ? cand : -1;  // viz: verify
    cout << ans << "\n";
    return 0;
}
