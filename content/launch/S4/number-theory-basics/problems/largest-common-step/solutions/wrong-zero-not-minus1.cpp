#include <bits/stdc++.h>
using namespace std;

// Mistake: forgets the case where all values are equal. Then every difference is 0, g stays 0,
// and the program prints 0 instead of -1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long g = 0;
    for (int i = 1; i < n; i++) g = std::gcd(g, a[i] > a[0] ? a[i] - a[0] : a[0] - a[i]);
    cout << g << "\n";
    return 0;
}
