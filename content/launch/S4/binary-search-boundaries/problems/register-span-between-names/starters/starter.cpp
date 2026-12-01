#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<string> a(n);   // the names of the sorted book
    for (auto &s : a) cin >> s;
    string out;
    while (q--) {
        string x, y;
        cin >> x >> y;
        int ans = 0;   // TODO: the number of lines from the first x to the last y, or 0
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
