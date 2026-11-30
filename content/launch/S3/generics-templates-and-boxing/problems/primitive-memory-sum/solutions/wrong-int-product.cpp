#include <bits/stdc++.h>
using namespace std;

// Bug: a[i] * a[j] is int times int, so it is computed in 32 bits. Products past 2147483647 overflow
// before they are ever stored in the long long total.
int main() {
    int n;
    long long x, A, C;
    cin >> n >> x >> A >> C;
    vector<int> a(n);
    for (int i = 0; i < n; i++) {
        x = (A * x + C) % 1000000001LL;
        a[i] = (int)x;
    }
    long long total = 0;
    for (int i = 0; i < n; i++) total = (total + a[i] * a[n - 1 - i] % 1000000007) % 1000000007;
    cout << total << "\n";
    return 0;
}
