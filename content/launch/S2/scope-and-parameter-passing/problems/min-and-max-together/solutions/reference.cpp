#include <bits/stdc++.h>
using namespace std;

// a is only read (const &, no copy). lo and hi are references (&) to main's
// variables, so writing them is how the two answers get back.
void minMax(const vector<int>& a, int& lo, int& hi) {
    lo = a[0];
    hi = a[0];  // viz: start
    int n = a.size();
    for (int i = 1; i < n; i++) {
        if (a[i] < lo) lo = a[i];
        if (a[i] > hi) hi = a[i];  // viz: check
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        int lo = 0, hi = 0;  // minMax writes the two answers here
        minMax(a, lo, hi);
        out += to_string(lo);
        out += ' ';
        out += to_string(hi);
        out += '\n';
    }
    cout << out;
    return 0;
}
