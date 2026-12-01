#include <bits/stdc++.h>
using namespace std;

// a is a reference (&) to main's vector; lo and hi are plain copies, we only read them.
void clampAll(vector<int>& a, int lo, int hi) {
    int n = a.size();
    for (int i = 0; i < n; i++) {
        if (a[i] < lo) {
            a[i] = lo;  // viz: raise
        } else if (a[i] > hi) {
            a[i] = hi;  // viz: lower
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, lo, hi;
    cin >> n >> lo >> hi;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    clampAll(a, lo, hi);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
