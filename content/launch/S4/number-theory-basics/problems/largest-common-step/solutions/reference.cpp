#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // d works exactly when d divides every a[i] - a[0]. So the answer is the gcd of those differences.
    long long g = 0;  // gcd(0, x) = x, so 0 is the right start
    for (int i = 1; i < n; i++) {
        long long diff = a[i] >= a[0] ? a[i] - a[0] : a[0] - a[i];  // viz: diff
        g = std::gcd(g, diff);  // viz: gcd
    }
    // g = 0 means every difference is 0: all values are equal and every d works.
    cout << (g > 0 ? g : -1) << "\n";
    return 0;
}
