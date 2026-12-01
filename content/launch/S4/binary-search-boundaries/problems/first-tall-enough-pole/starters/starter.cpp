#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);   // pole heights in road order
    for (auto &v : a) cin >> v;
    // TODO: prepare what you need from a here
    string out;
    while (q--) {
        int h;
        cin >> h;
        int ans = 0;   // TODO: the number of the first pole with height >= h, or -1
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
