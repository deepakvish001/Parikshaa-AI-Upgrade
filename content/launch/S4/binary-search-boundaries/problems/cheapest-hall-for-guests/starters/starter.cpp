#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<pair<int, int>> halls(n);   // (capacity, rent)
    for (int i = 0; i < n; i++) cin >> halls[i].first >> halls[i].second;
    // TODO: prepare what you need from the halls here
    string out;
    while (q--) {
        int g;
        cin >> g;
        int ans = 0;   // TODO: the smallest rent among the halls with capacity >= g, or -1
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
