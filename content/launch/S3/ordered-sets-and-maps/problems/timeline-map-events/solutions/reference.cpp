#include <bits/stdc++.h>
using namespace std;

// map<int, long long> minute -> change. Its keys stay sorted, so 1 walk in key order turns
// each value into the level just after that minute. The level can reach 4 * 10^10, so it is
// long long. A question x is the last key <= x: upper_bound(x), then 1 step back.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    map<int, long long> level;
    for (int i = 0; i < n; i++) {
        int t;
        long long d;
        cin >> t >> d;
        level[t] += d;
    }
    long long cur = 0, best = -1;
    int bestT = 0;
    for (auto &[t, v] : level) {
        cur += v;                                                              // viz: step
        v = cur;
        if (cur > best) {
            best = cur;
            bestT = t;                                                         // viz: peak
        }
    }
    string out = to_string(best) + ' ' + to_string(bestT) + '\n';
    for (int j = 0; j < q; j++) {
        int x;
        cin >> x;
        auto it = level.upper_bound(x);
        out += to_string(it == level.begin() ? 0LL : prev(it)->second) + '\n';  // viz: ask
    }
    cout << out;
    return 0;
}
