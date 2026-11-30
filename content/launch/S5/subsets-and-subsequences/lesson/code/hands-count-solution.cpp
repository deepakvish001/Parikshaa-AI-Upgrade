#include <bits/stdc++.h>
using namespace std;

int n, k;
vector<int> a;

// Return how many subsequences of a[i..n-1], added to sum, give exactly k.
long long countWays(int i, int sum) {
    if (i == n) return sum == k ? 1 : 0;                         // all decided
    return countWays(i + 1, sum + a[i]) + countWays(i + 1, sum); // pick + not pick
}

int main() {
    cin >> n >> k;
    a.resize(n);
    for (int& x : a) cin >> x;
    cout << countWays(0, 0) << "\n";
    return 0;
}
