#include <bits/stdc++.h>
using namespace std;

// Mistake: a hand-written Euclid on the signed differences a[i] - a[0], with no abs. In C++ the
// sign of x % y follows x, so a negative difference can leave g negative, and a negative d is printed.
long long euclid(long long x, long long y) {
    while (y != 0) {
        long long t = x % y;
        x = y;
        y = t;
    }
    return x;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long g = 0;
    for (int i = 1; i < n; i++) g = euclid(g, a[i] - a[0]);
    cout << (g != 0 ? g : -1) << "\n";
    return 0;
}
