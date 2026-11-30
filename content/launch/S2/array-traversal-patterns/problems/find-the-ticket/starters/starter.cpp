#include <bits/stdc++.h>
using namespace std;

// Return the position (1 for box 0, 2 for box 1, ...) of the FIRST coupon in a
// with number x, or -1 if no coupon has it.
int findTicket(const vector<long long>& a, long long x) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long x;
        cin >> x;
        out += to_string(findTicket(a, x));
        out += '\n';
    }
    cout << out;
    return 0;
}
