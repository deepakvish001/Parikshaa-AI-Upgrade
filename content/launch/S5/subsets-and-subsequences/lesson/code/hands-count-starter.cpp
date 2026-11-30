#include <bits/stdc++.h>
using namespace std;

int n, k;
vector<int> a;

// Return how many subsequences of a[i..n-1], added to sum, give exactly k.
long long countWays(int i, int sum) {
    // TODO: your code here
    return 0;
}

int main() {
    cin >> n >> k;
    a.resize(n);
    for (int& x : a) cin >> x;
    cout << countWays(0, 0) << "\n";
    return 0;
}
