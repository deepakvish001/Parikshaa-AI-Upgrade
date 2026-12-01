#include <bits/stdc++.h>
using namespace std;

struct Rec {
    int total, low, roll;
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
        vector<Rec> recs;
        recs.reserve(n);
        for (int i = 0; i < n; i++) {
            int r, x, y;
            cin >> r >> x >> y;
            recs.push_back({x + y, min(x, y), r});                             // viz: read
        }
        // All 3 rules, in order. Roll numbers are all different, so no 2 records tie fully.
        sort(recs.begin(), recs.end(), [](const Rec &p, const Rec &q) {
            if (p.total != q.total) return p.total > q.total;
            if (p.low != q.low) return p.low > q.low;
            return p.roll < q.roll;
        });
        string line;
        for (int i = 0; i < n; i++) {
            if (i) line += ' ';
            line += to_string(recs[i].roll);
        }
        out += line + "\n";                                                    // viz: answer
    }
    cout << out;
    return 0;
}
