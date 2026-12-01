#include <bits/stdc++.h>
using namespace std;

// Bug: checks s % m == r. In C++ the % of a negative total is 0 or negative (-7 % 5 is -2), so a window
// with a negative total and remainder r > 0 is never counted.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long m, r;
    cin >> n >> k >> m >> r;
    vector<long long> p(n);
    for (auto &x : p) cin >> x;
    long long s = 0;
    int count = 0;
    for (int i = 0; i < n; i++) {
        s += p[i];
        if (i >= k) s -= p[i - k];
        if (i >= k - 1 && s % m == r) count++;
    }
    cout << count << '\n';
    return 0;
}
