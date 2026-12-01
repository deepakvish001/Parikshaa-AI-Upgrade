#include <bits/stdc++.h>
using namespace std;

// Bug: the second pass loops with "int x", a copy of each item. x *= 2 changes the copy,
// and the vector keeps the old values, so line 3 repeats line 2.
void show(const vector<int>& v, string& out) {
    if (v.empty()) out += "EMPTY";
    for (size_t i = 0; i < v.size(); i++) out += (i > 0 ? " " : "") + to_string(v[i]);
    out += '\n';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    v.erase(remove_if(v.begin(), v.end(), [d](int x) { return x % d == 0; }), v.end());
    string out = to_string(n - (int)v.size()) + '\n';
    show(v, out);
    for (int x : v) if (x % 2 == 0) x *= 2;
    show(v, out);
    cout << out;
    return 0;
}
