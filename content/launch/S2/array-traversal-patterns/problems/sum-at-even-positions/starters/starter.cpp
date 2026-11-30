#include <bits/stdc++.h>
using namespace std;

// Return the sum of the values at positions 2, 4, 6, ... (counting the first value as position 1).
// Think about how big the sum can get.
long long sumAtEvenPositions(const vector<long long>& a) {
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
    cout << sumAtEvenPositions(a) << '\n';
    return 0;
}
