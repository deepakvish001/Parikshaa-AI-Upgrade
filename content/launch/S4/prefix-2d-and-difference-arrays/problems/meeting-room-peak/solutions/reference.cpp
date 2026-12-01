#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> bs(n), be(n);
    int T = 0;  // the last minute any booking ends
    for (int j = 0; j < n; j++) {
        cin >> bs[j] >> be[j];
        T = std::max(T, be[j]);
    }
    // d[t] = rooms taken at minute t minus rooms taken at minute t - 1. Index e <= T, so T + 1 boxes.
    vector<int> d(T + 1, 0);
    for (int j = 0; j < n; j++) {
        int s = bs[j], e = be[j];
        d[s] += 1;  // the room is in use from minute s ...
        d[e] -= 1;  // viz: book
    }
    // Walk the minutes 0..T - 1: after adding d[t], cur is the rooms in use during minute t.
    int cur = 0, best = 0, at = 0;
    for (int t = 0; t < T; t++) {
        cur += d[t];
        if (cur > best) {  // strictly larger: on a tie the earlier minute stays
            best = cur;
            at = t;  // viz: better
        }
    }
    cout << best << " " << at << "\n";
    return 0;
}
