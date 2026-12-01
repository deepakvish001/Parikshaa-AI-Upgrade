#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): the plain pick/not-pick count over all n items.
// It is correct, but the tree has 2^n leaves: 2^40 is about 1.1 * 10^12 for n = 40.
long long countFrom(const vector<long long>& a, int i, long long sum, long long k) {
    if (i == (int)a.size()) return sum == k ? 1 : 0;
    return countFrom(a, i + 1, sum + a[i], k) + countFrom(a, i + 1, sum, k);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << countFrom(a, 0, 0, k) << '\n';
    return 0;
}
