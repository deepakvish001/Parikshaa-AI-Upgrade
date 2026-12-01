#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // TODO: prepare what you need from a here
    string out;
    while (q--) {
        long long x;
        cin >> x;
        bool found = false;   // TODO: is some tray priced exactly x?
        out += found ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
