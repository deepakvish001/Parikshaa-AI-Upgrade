#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // a[i] = the seat the student in seat i moves to. After pass 1, a[i] holds
    // old + new * n, up to (n - 1) + (n - 1) * n, about 10^10: it needs long long.
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Pass 1: a[i] is still old when we reach i; a[a[i]] may be changed, so read it with % n.
    for (int i = 0; i < n; i++) {
        a[i] += (a[a[i]] % n) * n;   // viz: add
    }
    // Pass 2: keep only the new value.
    for (int i = 0; i < n; i++) {
        a[i] /= n;   // viz: split
    }
    string out;
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
