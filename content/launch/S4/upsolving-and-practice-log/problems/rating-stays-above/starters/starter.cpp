#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> rating(n + 1, 0);   // rating[1..n]
    for (int i = 1; i <= n; i++) cin >> rating[i];
    // TODO: prepare what you need from rating here
    string out;
    while (q--) {
        int t;
        cin >> t;
        int ans = 0;   // TODO: the first contest after which the rating never drops below t, or -1
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
