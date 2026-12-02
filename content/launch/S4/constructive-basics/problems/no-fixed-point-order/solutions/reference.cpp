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
        if (n == 1) {
            // The only copy is the student's own copy, so no plan exists.
            out += "-1\n";  // viz: none
            continue;
        }
        // Shift by one: student i checks copy i + 1, and student n checks copy 1.
        vector<int> p(n + 1);
        for (int i = 1; i <= n; i++) {
            p[i] = i % n + 1;  // viz: place
        }
        for (int i = 1; i <= n; i++) {
            out += to_string(p[i]);
            out += (i == n ? '\n' : ' ');
        }
    }
    cout << out;
    return 0;
}
