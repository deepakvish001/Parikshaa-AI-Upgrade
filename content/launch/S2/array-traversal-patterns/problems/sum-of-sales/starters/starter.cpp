#include <bits/stdc++.h>
using namespace std;

// Return the sum of all the numbers in a. Think about how big the sum can get.
long long totalSales(const vector<long long>& a) {
    // TODO: your code here
    return 0;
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
