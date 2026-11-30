#include <bits/stdc++.h>
using namespace std;

// Bug: the erase-remove idiom removes EVERY copy of x, but drop-value must remove only the
// first one. With 5 2 7 2 9 3, drop-value 2 leaves 5 7 9 3 instead of 5 7 2 9 3.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (auto &x : a) cin >> x;
    string op;
    for (int k = 0; k < q; k++) {
        int x;
        cin >> op >> x;
        if (op == "drop-at") a.erase(a.begin() + (x - 1));
        else a.erase(remove(a.begin(), a.end(), x), a.end());
    }
    string out;
    for (size_t i = 0; i < a.size(); i++) {
        if (i) out += ' ';
        out += to_string(a[i]);
    }
    if (a.empty()) out = "EMPTY";
    cout << out << '\n';
    return 0;
}
