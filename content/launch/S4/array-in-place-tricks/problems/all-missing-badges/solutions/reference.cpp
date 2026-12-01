#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Number v owns index v - 1. Seeing v makes a[v - 1] negative: "v is on some badge".
    // A cell may already be negative, so read the number with abs() and never flip it back.
    for (int i = 0; i < n; i++) {
        int v = abs(a[i]);
        if (a[v - 1] > 0) {
            a[v - 1] = -a[v - 1];  // viz: mark
        }
    }
    // A cell that is still positive was never marked: its number i + 1 is on no badge.
    string out;
    for (int i = 0; i < n; i++) {
        if (a[i] > 0) {
            if (!out.empty()) out += ' ';
            out += to_string(i + 1);  // viz: missing
        }
    }
    if (out.empty()) out = "NONE";
    out += '\n';
    cout << out;
    return 0;
}
