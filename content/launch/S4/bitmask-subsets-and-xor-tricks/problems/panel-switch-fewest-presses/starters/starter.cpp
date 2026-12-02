#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> s(n);
    for (int j = 0; j < n; j++) cin >> s[j];
    // TODO: prepare what you need from the switches here
    string out;
    while (q--) {
        int t;
        cin >> t;
        int ans = 0;   // TODO: the fewest switches that give pattern t, or -1
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
