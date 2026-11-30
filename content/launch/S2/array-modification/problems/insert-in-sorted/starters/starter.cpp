#include <bits/stdc++.h>
using namespace std;

// a holds size values in non-decreasing order, plus one free box at the end (a[size]).
// Put x in its place, after any values equal to x, by shifting the bigger values right.
// Return the box index (0-based) where x was put.
int insertInSorted(vector<int>& a, int size, int x) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, x;
    cin >> n >> x;
    vector<int> a(n + 1);  // one free box at the end
    for (int i = 0; i < n; i++) cin >> a[i];
    int p = insertInSorted(a, n, x);
    string out = to_string(p + 1) + "\n";
    for (int i = 0; i <= n; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
