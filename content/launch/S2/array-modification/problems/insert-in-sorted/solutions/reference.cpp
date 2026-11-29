#include <bits/stdc++.h>
using namespace std;

// a holds size values in non-decreasing order, plus one free box at the end.
// Shift every value bigger than x one box right, from the end, then put x in the hole.
int insertInSorted(vector<int>& a, int size, int x) {
    int i = size - 1;
    while (i >= 0 && a[i] > x) {
        a[i + 1] = a[i];  // viz: shift
        i--;
    }
    a[i + 1] = x;  // viz: place
    return i + 1;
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
