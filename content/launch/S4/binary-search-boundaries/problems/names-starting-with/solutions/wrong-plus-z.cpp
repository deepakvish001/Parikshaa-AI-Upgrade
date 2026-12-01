#include <bits/stdc++.h>
using namespace std;

// Wrong: ends the range at p + 'z' instead of p + '{'. Names that start with p and then have a 'z'
// (like "kaz" or "kazi" for the prefix "ka") are >= p + "z", so they fall outside the count.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<string> a(n);
    for (auto &s : a) cin >> s;
    string out;
    while (q--) {
        string p;
        cin >> p;
        long long cnt = lower_bound(a.begin(), a.end(), p + 'z') - lower_bound(a.begin(), a.end(), p);
        out += to_string(cnt);
        out += '\n';
    }
    cout << out;
    return 0;
}
