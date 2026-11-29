#include <bits/stdc++.h>
using namespace std;

// Wrong: finds the right box p, but shifts from the FRONT: a[p + 1] = a[p], then
// a[p + 2] = a[p + 1], ... Each step copies the value it has just written, so a[p] is copied
// into every box after it and the rest of the values are lost.
int insertInSorted(vector<int>& a, int size, int x) {
    int p = 0;
    while (p < size && a[p] <= x) p++;
    for (int i = p; i < size; i++) a[i + 1] = a[i];
    a[p] = x;
    return p;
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
