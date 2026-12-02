#include <bits/stdc++.h>
using namespace std;

// Bug: reads the question as "mistakes logged on days l..r" and prints 4 times that count.
// The reviews of a mistake fall 1 to 21 days after it is logged, not on the log day.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    cin >> m >> q;
    vector<long long> d(m);
    for (auto &x : d) cin >> x;
    sort(d.begin(), d.end());
    string out;
    while (q--) {
        long long l, r;
        cin >> l >> r;
        long long cnt = upper_bound(d.begin(), d.end(), r) - lower_bound(d.begin(), d.end(), l);
        out += to_string(4 * cnt);
        out += '\n';
    }
    cout << out;
    return 0;
}
