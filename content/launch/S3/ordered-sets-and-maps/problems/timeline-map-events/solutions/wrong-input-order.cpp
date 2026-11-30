#include <bits/stdc++.h>
using namespace std;

// Bug: walks the log lines in input order, not in time order. The running total after a line
// is not the level at that minute when earlier minutes come later in the input, and a minute
// whose lines cancel out (+500 then -500) shows a peak that never really happened.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    map<int, long long> level;
    long long cur = 0, best = -1;
    int bestT = 0;
    for (int i = 0; i < n; i++) {
        int t;
        long long d;
        cin >> t >> d;
        cur += d;
        level[t] = cur;
        if (cur > best) {
            best = cur;
            bestT = t;
        }
    }
    string out = to_string(best) + ' ' + to_string(bestT) + '\n';
    for (int j = 0; j < q; j++) {
        int x;
        cin >> x;
        auto it = level.upper_bound(x);
        out += to_string(it == level.begin() ? 0LL : prev(it)->second) + '\n';
    }
    cout << out;
    return 0;
}
