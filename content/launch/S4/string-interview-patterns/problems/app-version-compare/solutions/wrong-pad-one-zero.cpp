#include <bits/stdc++.h>
using namespace std;

// Makes 2 parts the same length by putting zeros in front of the shorter one, 1 zero at a time:
// x = "0" + x copies the whole part every time, so a part with a very long run of leading zeros
// costs O(L^2).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        string a, b;
        cin >> a >> b;
        vector<string> pa, pb;
        string cur;
        stringstream sa(a), sb(b);
        while (getline(sa, cur, '.')) pa.push_back(cur);
        while (getline(sb, cur, '.')) pb.push_back(cur);
        char verdict = '=';
        size_t parts = max(pa.size(), pb.size());
        for (size_t k = 0; k < parts && verdict == '='; k++) {
            string x = k < pa.size() ? pa[k] : "0";
            string y = k < pb.size() ? pb[k] : "0";
            while (x.size() < y.size()) x = "0" + x;
            while (y.size() < x.size()) y = "0" + y;
            if (x < y) verdict = '<';
            else if (x > y) verdict = '>';
        }
        out += verdict;
        out += '\n';
    }
    cout << out;
    return 0;
}
