#include <bits/stdc++.h>
using namespace std;

// Mistake: stores the current weight BEFORE looking for its partner. When T = 2 * w[j] and that
// weight is new, the lookup finds the tiffin itself and prints "j j", a pair of 1 tiffin.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    unordered_map<long long, int> first;
    for (int j = 1; j <= n; j++) {
        long long x;
        cin >> x;
        first.emplace(x, j);
        auto it = first.find(t - x);
        if (it != first.end()) {
            cout << it->second << " " << j << "\n";
            return 0;
        }
    }
    cout << -1 << "\n";
    return 0;
}
