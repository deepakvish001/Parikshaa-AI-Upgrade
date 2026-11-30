#include <bits/stdc++.h>
using namespace std;

// Wrong: lo and hi have no &, so they are copies of main's variables.
// The function finds the right answers in its copies, and main still prints 0 0.
void minMax(const vector<int>& a, int lo, int hi) {
    lo = a[0];
    hi = a[0];
    int n = a.size();
    for (int i = 1; i < n; i++) {
        if (a[i] < lo) lo = a[i];
        if (a[i] > hi) hi = a[i];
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
