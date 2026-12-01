#include <bits/stdc++.h>
using namespace std;

long long solve(int n, long long T, const vector<long long>& a) {
    // TODO: return the number of triples i < j < k with a[i] + a[j] + a[k] == T.
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long T;
    cin >> n >> T;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << solve(n, T, a) << '\n';
    return 0;
}
