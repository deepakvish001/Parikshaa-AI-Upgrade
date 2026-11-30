#include <bits/stdc++.h>
using namespace std;

// Add each value of v to the end of pos (> 0) or neg (< 0). A 0 is a draw: it goes in neither.
// pos and neg are passed by reference, so the caller's lists change.
void splitBySign(const vector<long long>& v, vector<long long>& pos, vector<long long>& neg) {
    for (int i = 0; i < (int)v.size(); i++) {
        long long x = v[i];
        if (x > 0) pos.push_back(x);  // viz: win
        else if (x < 0) neg.push_back(x);  // viz: loss
        else continue;  // viz: draw
    }
}

// The text of one output line: the values with single spaces, or EMPTY.
string lineOf(const vector<long long>& w) {
    if (w.empty()) return "EMPTY";
    string s;
    for (size_t i = 0; i < w.size(); i++) {
        if (i > 0) s += ' ';
        s += to_string(w[i]);
    }
    return s;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> v;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        v.push_back(x);
    }
    vector<long long> pos, neg;
    splitBySign(v, pos, neg);
    cout << lineOf(pos) << '\n' << lineOf(neg) << '\n';
    return 0;
}
