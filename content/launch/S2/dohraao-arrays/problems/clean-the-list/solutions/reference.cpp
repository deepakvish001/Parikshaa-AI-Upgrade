#include <bits/stdc++.h>
using namespace std;

// Copy every reading we keep to box w, the next free box at the front. Returns how many were kept.
int cleanList(vector<int>& a, int n) {
    int w = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] < 0) {
            continue;  // viz: skip
        }
        a[w] = a[i];  // viz: keep
        w++;
    }
    return w;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int w = cleanList(a, n);
    string out = to_string(w) + "\n";
    for (int i = 0; i < w; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
