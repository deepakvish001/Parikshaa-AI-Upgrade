#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> r(n), d(n);
    for (auto& x : r) cin >> x;   // our raiders
    for (auto& x : d) cin >> x;   // their defenders
    sort(r.begin(), r.end());
    sort(d.begin(), d.end());
    int wins = 0;   // d[0..wins-1] are beaten; d[wins] is the weakest defender not beaten yet
    int rest = 0;   // raiders who cannot beat anyone left; they will face the leftover defenders
    for (int k = 0; k < n; k++) {
        if (wins < n && r[k] > d[wins]) {
            wins++;   // viz: win
        } else {
            rest++;   // viz: rest
        }
    }
    cout << wins << '\n';
    return 0;
}
