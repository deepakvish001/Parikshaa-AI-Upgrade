#include <bits/stdc++.h>
using namespace std;

// The part of v that starts at index i: returns its digits without leading zeros ("" means 0),
// and moves i past the part and its dot.
string nextPart(const string &v, size_t &i) {
    size_t j = i;
    while (j < v.size() && v[j] != '.') j++;
    size_t s = i;
    while (s < j && v[s] == '0') s++;   // skip the leading zeros
    string part = v.substr(s, j - s);
    i = j + 1;
    return part;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        string a, b;
        cin >> a >> b;
        size_t ia = 0, ib = 0;
        char verdict = '=';
        while (ia < a.size() || ib < b.size()) {
            string x = ia < a.size() ? nextPart(a, ia) : "";   // a missing part is 0
            string y = ib < b.size() ? nextPart(b, ib) : "";
            if (x != y) {   // viz: part
                // more digits means bigger; with equal length, the string order is the number order
                if (x.size() != y.size()) verdict = x.size() < y.size() ? '<' : '>';
                else verdict = x < y ? '<' : '>';
                break;
            }
        }
        out += verdict;   // viz: pair
        out += '\n';
    }
    cout << out;
    return 0;
}
