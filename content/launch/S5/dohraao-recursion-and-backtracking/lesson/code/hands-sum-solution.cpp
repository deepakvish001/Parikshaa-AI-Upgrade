#include <bits/stdc++.h>
using namespace std;

vector<long long> a;   // sorted, all values positive
long long T;

// Count the groups of a[i..n-1] that add up to exactly T - sum.
long long countWays(int i, long long sum) {
    if (sum == T) return 1;                       // values are positive: nothing more can be added
    if (i == (int)a.size()) return 0;
    if (sum + a[i] > T) return 0;                 // prune: a[i] and every later value is too big
    return countWays(i + 1, sum + a[i])           // pick a[i]
         + countWays(i + 1, sum);                 // skip a[i]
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
