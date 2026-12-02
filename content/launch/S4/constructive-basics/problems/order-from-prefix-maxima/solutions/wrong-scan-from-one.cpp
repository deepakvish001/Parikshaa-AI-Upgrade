#include <bits/stdc++.h>
using namespace std;

// Slow but correct: for every place where the board stays, scan the tickets again from 1 to find
// the smallest one that is neither used nor a later jump. The scan restarts at 1 each time, so it
// walks over all the tickets used before: about n^2 / 2 = 5 * 10^9 steps for n = 10^5.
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
        vector<char> isRec(n + 2, 0), used(n + 2, 0);
        isRec[q[0]] = 1;
        for (int i = 1; i < n; i++)
            if (q[i] > q[i - 1]) isRec[q[i]] = 1;
        vector<int> p(n);
        for (int i = 0; i < n && !bad; i++) {
            if (i == 0 || q[i] > q[i - 1]) {
                p[i] = q[i];
            } else {
                int v = 1;
                while (v <= n && (used[v] || isRec[v])) v++;
                if (v >= q[i]) { bad = true; break; }
                p[i] = v;
            }
            used[p[i]] = 1;
        }
        if (bad) { out += "-1\n"; continue; }
        for (int i = 0; i < n; i++) {
            if (i) out += ' ';
            out += to_string(p[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
