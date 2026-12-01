#include <bits/stdc++.h>
using namespace std;

// Sort, then walk down from the longest rod and test only 3 neighbours at a time.
// A length is up to 2*10^9, so x + y reaches 4*10^9: the rods are long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    sort(a.begin(), a.end());
    string out;
    for (int i = n - 1; i >= 2; i--) {
        long long x = a[i - 2], y = a[i - 1], z = a[i];
        bool ok = x + y > z;                                                   // viz: check
        if (ok) {
            out = "YES\n" + to_string(x) + " " + to_string(y) + " " + to_string(z) + "\n"; // viz: found
            break;
        }
    }
    if (out.empty()) out = "NO\n";
    cout << out;
    return 0;
}
