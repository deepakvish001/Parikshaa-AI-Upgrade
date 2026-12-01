#include <bits/stdc++.h>
using namespace std;

// Wrong: compares the parts as numbers while both versions have parts left, but then says the
// version with MORE parts is newer. It forgets that missing parts count as 0, so 2.0 beats 2.
int compareVersions(const string& a, const string& b) {
    int n = (int)a.size(), m = (int)b.size();
    int i = 0, j = 0;
    while (i < n && j < m) {
        long long x = 0, y = 0;
        while (i < n && a[i] != '.') { x = x * 10 + (a[i] - '0'); i++; }
        while (j < m && b[j] != '.') { y = y * 10 + (b[j] - '0'); j++; }
        if (x != y) return x > y ? 1 : -1;
        i++;
        j++;
    }
    if (i < n) return 1;
    if (j < m) return -1;
    return 0;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string a, b;
        cin >> a >> b;
        int c = compareVersions(a, b);
        cout << (c > 0 ? "FIRST" : c < 0 ? "SECOND" : "SAME") << '\n';
    }
    return 0;
}
