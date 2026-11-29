#include <bits/stdc++.h>
using namespace std;

// Wrong: puts "return -1" in an else INSIDE the loop. If box 0 does not match,
// it gives up at once, so only a number on the very first coupon is ever found.
int findTicket(const vector<long long>& a, long long x) {
    for (int i = 0; i < (int)a.size(); i++) {
        if (a[i] == x) {
            return i + 1;
        } else {
            return -1;
        }
    }
    return -1;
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
    while (q--) {
        long long x;
        cin >> x;
        cout << findTicket(a, x) << '\n';
    }
    return 0;
}
