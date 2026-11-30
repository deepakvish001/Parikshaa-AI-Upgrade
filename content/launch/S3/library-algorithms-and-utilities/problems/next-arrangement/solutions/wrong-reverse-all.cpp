#include <bits/stdc++.h>
using namespace std;

// Bug: finds the pivot and swaps it correctly, but then reverses the WHOLE row instead of
// only the suffix after the pivot, so the front of the row is scrambled.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &v : a) cin >> v;
    bool moved = true;
    int i = n - 2;
    while (i >= 0 && a[i] >= a[i + 1]) i--;
    if (i < 0) {
        reverse(a.begin(), a.end());
        moved = false;
    } else {
        int j = n - 1;
        while (a[j] <= a[i]) j--;
        swap(a[i], a[j]);
        reverse(a.begin(), a.end());
    }
    string out;
    for (int k = 0; k < n; k++) {
        if (k) out += ' ';
        out += to_string(a[k]);
    }
    out += '\n';
    if (!moved) out += "WRAPPED\n";
    cout << out;
    return 0;
}
