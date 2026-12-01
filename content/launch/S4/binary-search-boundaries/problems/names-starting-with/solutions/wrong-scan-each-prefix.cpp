#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every prefix it looks at every name in the diary. That is O(n) string
// checks per prefix, about 6 * 10^9 for 10^5 names and 6 * 10^4 prefixes.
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
        int cnt = 0;
        for (int i = 0; i < n; i++)
            if (a[i].compare(0, p.size(), p) == 0) cnt++;
        out += to_string(cnt);
        out += '\n';
    }
    cout << out;
    return 0;
}
