#include <bits/stdc++.h>
using namespace std;

vector<long long> a;   // sorted, all values positive
long long T;

// Count the groups of a[i..n-1] that add up to exactly T - sum.
long long countWays(int i, long long sum) {
    // TODO: your code here (base cases, the prune, then pick + skip)
    return 0;
}

int main() {
    int n;
    cin >> n >> T;
    a.resize(n);
    for (auto& x : a) cin >> x;
    sort(a.begin(), a.end());
    cout << countWays(0, 0) << "\n";
    return 0;
}
