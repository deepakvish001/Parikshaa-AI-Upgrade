#include <bits/stdc++.h>
using namespace std;

// Return the value of a closest to t. On a tie, return the smaller value.
// Think about how big the gap between a value and t can get.
long long nearestToTarget(const vector<long long>& a, long long t) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << nearestToTarget(a, t) << '\n';
    return 0;
}
