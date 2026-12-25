#include <bits/stdc++.h>
using namespace std;

// a chairs in row 1, each next row d more, n rows. Return all the chairs.
long long totalChairs(long long a, long long d, long long n) {
    return n * (2 * a + (n - 1) * d) / 2;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    vector<long long> totals;
    for (int i = 0; i < t; i++) {
        long long a, d, n;
        cin >> a >> d >> n;
        totals.push_back(totalChairs(a, d, n));  // viz: hall
    }
    for (long long total : totals) cout << total << '\n';
    return 0;
}
