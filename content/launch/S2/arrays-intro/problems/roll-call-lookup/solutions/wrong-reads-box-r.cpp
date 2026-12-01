#include <bits/stdc++.h>
using namespace std;

// Wrong: makes one extra box "to be safe", stores rolls 1..n in boxes 0..n-1,
// but then reads box r instead of box r - 1. Every answer is the next student's mark,
// and roll n reads the empty extra box, which holds 0.
int markOf(const vector<int>& a, int r) {
    return a[r];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n + 1);
    for (int i = 0; i < n; i++) cin >> a[i];
    int q;
    cin >> q;
    while (q--) {
        int r;
        cin >> r;
        cout << markOf(a, r) << '\n';
    }
    return 0;
}
