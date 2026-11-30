#include <bits/stdc++.h>
using namespace std;

// Wrong: pos and neg are taken BY VALUE, so the function fills its own copies.
// The caller's lists stay empty and both lines print EMPTY.
void splitBySign(const vector<long long>& v, vector<long long> pos, vector<long long> neg) {
    for (long long x : v) {
        if (x > 0) pos.push_back(x);
        else if (x < 0) neg.push_back(x);
    }
}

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
    vector<long long> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    vector<long long> pos, neg;
    splitBySign(v, pos, neg);
    cout << lineOf(pos) << '\n' << lineOf(neg) << '\n';
    return 0;
}
