#include <bits/stdc++.h>
using namespace std;

// Return how many pairs i < j have a[i] + a[j] == target.
// The answer can pass 2^31 - 1, so it is a long long.
long long countPairs(const vector<int>& a, int target) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, target;
    cin >> n >> target;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << countPairs(a, target) << '\n';
    return 0;
}
