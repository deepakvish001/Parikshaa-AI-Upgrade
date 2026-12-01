#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);   // today's sheet: a sorted list, turned at 1 point
    for (auto &v : a) cin >> v;
    string out;
    while (q--) {
        long long x;
        cin >> x;
        int ans = 0;   // TODO: the 1-based position of x on the sheet, or -1
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
