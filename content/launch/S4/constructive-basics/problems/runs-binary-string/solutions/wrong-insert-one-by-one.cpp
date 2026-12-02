#include <bits/stdc++.h>
using namespace std;

// Slow but correct: first build the bare alternating skeleton of x + 1 runs of length 1,
// starting with the more frequent letter. Then add the missing letters one at a time: insert
// a copy of the first letter at the front, or of the other letter right after the first run,
// and count the letters of the whole string again before each insert. Every insert and every
// count walks the string: O((a + b)^2), about 10^11 steps for a + b = 5 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int c = 0; c < t; c++) {
        int a, b, x;
        cin >> a >> b >> x;
        if (x > 2 * min(a, b)) {
            out += "-1\n";
            continue;
        }
        char big = '0', small = '1';
        int p = a, q = b;
        if (a < b) { big = '1'; small = '0'; p = b; q = a; }
        string s;
        for (int j = 0; j <= x; j++) s += (j % 2 == 0) ? big : small;
        while ((int)count(s.begin(), s.end(), big) < p) s.insert(s.begin(), big);
        while ((int)count(s.begin(), s.end(), small) < q) {
            size_t firstRun = 0;
            while (s[firstRun] == big) firstRun++;
            s.insert(s.begin() + firstRun, small);
        }
        out += s;
        out += '\n';
    }
    cout << out;
    return 0;
}
