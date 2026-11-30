#include <bits/stdc++.h>
using namespace std;

// a[0] b[0] a[1] b[1] ... while both words have letters, then the rest of the longer word.
string zigzagMerge(const string& a, const string& b) {
    int m = (int)min(a.size(), b.size());
    string r;
    r.reserve(a.size() + b.size());
    for (int i = 0; i < m; i++) {
        r += a[i];
        r += b[i];  // viz: pair
    }
    r += a.substr(m);
    r += b.substr(m);  // viz: tail
    return r;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string a, b, out;
    while (t--) {
        cin >> a >> b;
        out += zigzagMerge(a, b);
        out += '\n';
    }
    cout << out;
    return 0;
}
