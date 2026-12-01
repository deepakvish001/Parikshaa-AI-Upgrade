#include <bits/stdc++.h>
using namespace std;

// Bug (speed): the peak is right, but every question walks the map from the first minute and
// adds up the changes until the key passes x. With 4 * 10^4 minutes and 4 * 10^4 questions after
// the last minute that is 1.6 * 10^9 steps through the tree.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    map<int, long long> change;
    for (int i = 0; i < n; i++) {
        int t;
        long long d;
        cin >> t >> d;
        change[t] += d;
    }
    long long cur = 0, best = -1;
    int bestT = 0;
    for (auto &[t, v] : change) {
        cur += v;
        if (cur > best) {
            best = cur;
            bestT = t;
        }
    }
    string out = to_string(best) + ' ' + to_string(bestT) + '\n';
    for (int j = 0; j < q; j++) {
        int x;
        cin >> x;
        long long sum = 0;
        for (auto it = change.begin(); it != change.end() && it->first <= x; ++it) sum += it->second;
        out += to_string(sum) + '\n';
    }
    cout << out;
    return 0;
}
