#include <bits/stdc++.h>
using namespace std;

// Bug: fills every place where the board stays with the smallest free ticket, but never checks
// that this ticket is smaller than the board. When the board is too low (q[i] < i), it prints an
// order whose running maximum differs from q, instead of -1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int c = 0; c < t; c++) {
        int n;
        cin >> n;
        vector<int> q(n);
        for (auto &x : q) cin >> x;
        bool bad = false;
        for (int i = 1; i < n; i++)
            if (q[i] < q[i - 1]) { bad = true; break; }
        if (bad) { out += "-1\n"; continue; }
        vector<char> isRec(n + 2, 0);
        isRec[q[0]] = 1;
        for (int i = 1; i < n; i++)
            if (q[i] > q[i - 1]) isRec[q[i]] = 1;
        int v = 1;
        for (int i = 0; i < n; i++) {
            int x;
            if (i == 0 || q[i] > q[i - 1]) x = q[i];
            else {
                while (v <= n && isRec[v]) v++;
                x = v++;
            }
            if (i) out += ' ';
            out += to_string(x);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
