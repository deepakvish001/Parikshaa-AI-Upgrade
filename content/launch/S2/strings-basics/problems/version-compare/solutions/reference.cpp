#include <bits/stdc++.h>
using namespace std;

// Walk both versions part by part. i and j point at the start of the next part.
// A version that has run out gives 0 for every missing part.
// Returns 1 if a is newer, -1 if b is newer, 0 if they are the same version.
int compareVersions(const string& a, const string& b) {
    int n = (int)a.size(), m = (int)b.size();
    int i = 0, j = 0;
    while (i < n || j < m) {
        long long x = 0;
        while (i < n && a[i] != '.') {
            x = x * 10 + (a[i] - '0');
            i++;
        }
        long long y = 0;
        while (j < m && b[j] != '.') {
            y = y * 10 + (b[j] - '0');
            j++;
        }
        if (x != y) {  // viz: part
            if (x > y) return 1;
            return -1;
        }
        i++;  // step over the dot
        j++;
    }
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
        string label;
        if (c > 0) label = "FIRST";
        else if (c < 0) label = "SECOND";
        else label = "SAME";
        out += label;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
