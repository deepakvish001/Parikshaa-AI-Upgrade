#include <bits/stdc++.h>
using namespace std;

// Bug: erases v[i] and then still does i++. After the erase, the next item has moved down
// into position i, so the loop jumps over it: of 2 removable items in a row, the second stays.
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
    for (size_t i = 0; i < v.size(); i++) {
        if (v[i] % d == 0) v.erase(v.begin() + i);
    }
    string out = to_string(n - (int)v.size()) + '\n';
    show(v, out);
    for (int& x : v) if (x % 2 == 0) x *= 2;
    show(v, out);
    cout << out;
    return 0;
}
