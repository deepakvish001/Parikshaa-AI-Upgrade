#include <bits/stdc++.h>
using namespace std;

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
        for (int i = 1; i < n; i++) {
            if (q[i] < q[i - 1]) {  // the biggest ticket so far can never go down
                out += "-1\n";   // viz: drop
                bad = true;
                break;
            }
        }
        if (bad) continue;
        vector<char> isRec(n + 2, 0);   // isRec[v]: v is a new biggest ticket somewhere
        isRec[q[0]] = 1;
        for (int i = 1; i < n; i++)
            if (q[i] > q[i - 1]) isRec[q[i]] = 1;
        vector<int> p;
        int v = 1;   // the smallest ticket that is not a record and not used yet
        bool stuck = false;
        for (int i = 0; i < n; i++) {
            if (i == 0 || q[i] > q[i - 1]) {
                p.push_back(q[i]);   // a jump on the board: this ticket is forced  // viz: record
                continue;
            }
            while (v <= n && isRec[v]) v++;
            if (v >= q[i]) {  // no free ticket is smaller than the board
                out += "-1\n";   // viz: stuck
                stuck = true;
                break;
            }
            p.push_back(v);   // viz: fill
            v++;
        }
        if (stuck) continue;
        for (int i = 0; i < n; i++) {
            if (i) out += ' ';
            out += to_string(p[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
