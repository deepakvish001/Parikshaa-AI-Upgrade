#include <bits/stdc++.h>
using namespace std;

// Write the smallest number of a into lo and the biggest into hi.
// lo and hi are references (&) to main's variables. Return nothing.
void minMax(const vector<int>& a, int& lo, int& hi) {
    // TODO: your code here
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
