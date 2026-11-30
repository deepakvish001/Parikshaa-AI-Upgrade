#include <bits/stdc++.h>
using namespace std;

// Wrong: takes letters in pairs while both words have one, and then stops.
// The rest of the longer word is never added.
string zigzagMerge(const string& a, const string& b) {
    int m = (int)min(a.size(), b.size());
    string r;
    for (int i = 0; i < m; i++) {
        r += a[i];
        r += b[i];
    }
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
        out += zigzagMerge(a, b) + "\n";
    }
    cout << out;
    return 0;
}
