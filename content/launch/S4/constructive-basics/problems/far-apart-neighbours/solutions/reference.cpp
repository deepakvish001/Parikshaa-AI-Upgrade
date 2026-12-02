#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int c = 1; c <= t; c++) {
        int n;
        cin >> n;  // viz: case
        if (n == 2 || n == 3) {
            // Roll number 2 has a neighbour, and every other roll number (1 or 3) is next to 2.
            out += "-1\n";  // viz: none
            continue;
        }
        // All even roll numbers in order, then all odd ones: inside each half the gap is 2,
        // and where they meet the largest even (at least 4) stands next to 1.
        vector<int> p;
        for (int v = 2; v <= n; v += 2) {
            p.push_back(v);  // viz: even
        }
        for (int v = 1; v <= n; v += 2) {
            p.push_back(v);  // viz: odd
        }
        for (int i = 0; i < n; i++) {
            out += to_string(p[i]);
            out += (i == n - 1 ? '\n' : ' ');
        }
    }
    cout << out;
    return 0;
}
