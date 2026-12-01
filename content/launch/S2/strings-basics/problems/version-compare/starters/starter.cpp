#include <bits/stdc++.h>
using namespace std;

// Return 1 if version a is newer, -1 if version b is newer, 0 if they are the same.
// Compare part by part as numbers; a missing part counts as 0.
int compareVersions(const string& a, const string& b) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string a, b;
        cin >> a >> b;
        int c = compareVersions(a, b);
        if (c > 0) out += "FIRST\n";
        else if (c < 0) out += "SECOND\n";
        else out += "SAME\n";
    }
    cout << out;
    return 0;
}
