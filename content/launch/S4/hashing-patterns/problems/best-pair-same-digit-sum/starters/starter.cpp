#include <bits/stdc++.h>
using namespace std;

long long solve(const vector<long long>& a) {
    // TODO: return the largest a[i] + a[j] (i != j) among pairs with equal digit sums,
    // or -1 if there is no such pair.
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << solve(a) << '\n';
    return 0;
}
