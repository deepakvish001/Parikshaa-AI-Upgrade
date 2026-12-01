#include <bits/stdc++.h>
using namespace std;

// Change main's vector a: a reading below lo becomes lo, a reading above hi
// becomes hi. a is a reference (&). Return nothing.
void clampAll(vector<int>& a, int lo, int hi) {
    // TODO: your code here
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
