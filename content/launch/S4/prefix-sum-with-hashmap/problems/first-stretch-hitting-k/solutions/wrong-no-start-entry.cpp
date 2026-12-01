#include <bits/stdc++.h>
using namespace std;

// Bug: the map starts empty, without the entry pre[0] = 0 for day 0. A stretch that starts on
// day 1 (l = 1) is never found, so it reports a later end or -1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    unordered_map<long long, int> last;
    long long pre = 0;
    for (int r = 1; r <= n; r++) {
        long long x;
        cin >> x;
        pre += x;
        auto it = last.find(pre - k);
        if (it != last.end()) {
            cout << it->second + 1 << " " << r << "\n";
            return 0;
        }
        last[pre] = r;
    }
    cout << -1 << "\n";
    return 0;
}
