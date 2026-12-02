#include <bits/stdc++.h>
using namespace std;

// Builds the walk 1 tile at a time and, after every tile, recounts the different hops of the
// whole walk so far from scratch, to be sure the count never passes k. Correct, but O(n^2):
// about 5 * 10^9 steps for n = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<int> p;
        vector<char> seen(n + 1, 0);
        int lo = 1, hi = k + 1, next = k + 2;
        bool fromLow = true;
        for (int step = 0; step < n; step++) {
            if (lo <= hi) {
                p.push_back(fromLow ? lo++ : hi--);
                fromLow = !fromLow;
            } else {
                p.push_back(next++);
            }
            int kinds = 0;
            for (int i = 1; i < (int)p.size(); i++) {
                int d = abs(p[i] - p[i - 1]);
                if (!seen[d]) { seen[d] = 1; kinds++; }
            }
            for (int i = 1; i < (int)p.size(); i++) seen[abs(p[i] - p[i - 1])] = 0;
            if (kinds > k) return 1;
        }
        for (int i = 0; i < n; i++) {
            out += to_string(p[i]);
            out += (i + 1 < n ? ' ' : '\n');
        }
    }
    cout << out;
    return 0;
}
