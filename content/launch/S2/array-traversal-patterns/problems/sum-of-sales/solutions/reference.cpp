#include <bits/stdc++.h>
using namespace std;

// Add every day's sales. The total can reach 10^14, so it must be long long.
long long totalSales(const vector<long long>& a) {
    long long total = 0;
    for (int i = 0; i < (int)a.size(); i++) {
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
    cout << totalSales(a) << '\n';
    return 0;
}
