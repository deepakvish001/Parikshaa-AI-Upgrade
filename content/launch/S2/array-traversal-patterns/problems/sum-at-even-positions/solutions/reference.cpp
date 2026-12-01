#include <bits/stdc++.h>
using namespace std;

// Positions 2, 4, 6, ... are boxes 1, 3, 5, ...: start at box 1 and jump by 2.
// The total can reach 5 * 10^13, so it is a long long.
long long sumAtEvenPositions(const vector<long long>& a) {
    int n = a.size();
    long long total = 0;
    for (int i = 1; i < n; i += 2) {
        total += a[i];  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << sumAtEvenPositions(a) << '\n';
    return 0;
}
