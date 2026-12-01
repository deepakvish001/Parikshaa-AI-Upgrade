#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for each defender, weakest first, scan our sorted raiders from the start for the
// weakest unused one who is stronger. The scan walks past the used raiders again every time: O(n^2),
// up to about 2 * 10^10 steps for 2 * 10^5 players.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> r(n), d(n);
    for (auto& x : r) cin >> x;
    for (auto& x : d) cin >> x;
    sort(r.begin(), r.end());
    sort(d.begin(), d.end());
    vector<char> used(n, 0);
    int wins = 0;
    for (int j = 0; j < n; j++) {
        for (int k = 0; k < n; k++) {
            if (!used[k] && r[k] > d[j]) {
                used[k] = 1;
                wins++;
                break;
            }
        }
    }
    cout << wins << '\n';
    return 0;
}
