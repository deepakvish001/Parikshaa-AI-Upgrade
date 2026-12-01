#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> s(n), d(n);   // booking i + 1 starts at minute s[i] and lasts d[i] minutes
    for (int i = 0; i < n; i++) cin >> s[i] >> d[i];
    string out;
    while (q--) {
        int t;
        cin >> t;
        int ans = 0;   // TODO: the number of the booking that holds minute t, or 0
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
