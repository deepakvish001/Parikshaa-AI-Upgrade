#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: XORs every pair i < j and adds it up. That is n(n - 1) / 2 pairs,
// about 1.1 * 10^10 for 1.5 * 10^5 values.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long total = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            total += a[i] ^ a[j];
    cout << total << '\n';
    return 0;
}
