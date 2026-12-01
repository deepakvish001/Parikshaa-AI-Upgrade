#include <bits/stdc++.h>
using namespace std;

// Compares the common parts correctly, but when they are all equal it calls the version with more
// parts newer. A missing part counts as 0, so 1.0.0 and 1 are the same version.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        string a, b, cur;
        cin >> a >> b;
        vector<string> pa, pb;
        stringstream sa(a), sb(b);
        while (getline(sa, cur, '.')) pa.push_back(cur.substr(min(cur.find_first_not_of('0'), cur.size())));
        while (getline(sb, cur, '.')) pb.push_back(cur.substr(min(cur.find_first_not_of('0'), cur.size())));
        char verdict = '=';
        for (size_t k = 0; k < min(pa.size(), pb.size()); k++) {
            const string &x = pa[k], &y = pb[k];
            if (x == y) continue;
            if (x.size() != y.size()) verdict = x.size() < y.size() ? '<' : '>';
            else verdict = x < y ? '<' : '>';
            break;
        }
        if (verdict == '=' && pa.size() != pb.size()) verdict = pa.size() < pb.size() ? '<' : '>';
        out += verdict;
        out += '\n';
    }
    cout << out;
    return 0;
}
