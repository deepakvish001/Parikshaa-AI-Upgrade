#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> d(n), r(n);   // the change days (strictly increasing) and the rate that starts on each
    for (int i = 0; i < n; i++) cin >> d[i] >> r[i];
    string out;
    while (q--) {
        int t;
        cin >> t;
        int ans = 0;   // TODO: the rate in force on day t, or -1
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
