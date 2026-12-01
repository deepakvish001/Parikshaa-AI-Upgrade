#include <bits/stdc++.h>
using namespace std;

// Mistake: uses lower_bound and upper_bound, but only checks that lower_bound is not the end. When x is missing,
// lower_bound points at the next larger room, and the program prints a "block" like "6 5" instead of -1 -1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    string out;
    for (int k = 0; k < q; k++) {
        int x;
        cin >> x;
        int lb = lower_bound(a.begin(), a.end(), x) - a.begin();
        int ub = upper_bound(a.begin(), a.end(), x) - a.begin();
        if (lb == n) out += "-1 -1\n";
        else out += to_string(lb + 1) + " " + to_string(ub) + "\n";
    }
    cout << out;
    return 0;
}
