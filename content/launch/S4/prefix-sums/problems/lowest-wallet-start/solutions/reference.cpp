#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // pre is the running total a[0] + ... + a[i]. It can reach -5 * 10^13, so it is long long.
    // Before day 1 it is 0, and that start counts too: the wallet holds S, and S is at least 1.
    long long pre = 0;
    long long low = 0;
    for (int i = 0; i < n; i++) {
        pre += a[i];  // viz: day
        if (pre < low) {
            low = pre;  // viz: low
        }
    }
    // The balance after day i is S + pre. We need S + low >= 1, so S = 1 - low.
    long long s = 1 - low;
    cout << s << "\n";  // viz: answer
    return 0;
}
