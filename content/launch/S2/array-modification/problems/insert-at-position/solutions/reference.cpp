#include <bits/stdc++.h>
using namespace std;

// a has one free box at the end. Open a hole at box p - 1 by shifting from the END,
// so no value is overwritten before it has moved, then put x in the hole.
void insertAt(vector<int>& a, int size, int p, int x) {
    int pos = p - 1;
    for (int i = size; i > pos; i--) {
        a[i] = a[i - 1];  // viz: shift
    }
    a[pos] = x;  // viz: place
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n + 1);
    for (int i = 0; i < n; i++) cin >> a[i];
    int p, x;
    cin >> p >> x;
    insertAt(a, n, p, x);
    string out;
    for (int i = 0; i <= n; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
