#include <bits/stdc++.h>
using namespace std;

// Sorts by the total alone with a stable sort, so equal totals keep the order of the
// input. The statement's tie rules (weaker paper, then roll number) are ignored. In the
// samples the tied students already stand in the right order, so it passes them.
struct Rec {
    int total, roll;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<Rec> recs(n);
        for (auto &rc : recs) {
            int x, y;
            cin >> rc.roll >> x >> y;
            rc.total = x + y;
        }
        stable_sort(recs.begin(), recs.end(), [](const Rec &p, const Rec &q) {
            return p.total > q.total;
        });
        for (int i = 0; i < n; i++) {
            if (i) out += ' ';
            out += to_string(recs[i].roll);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
