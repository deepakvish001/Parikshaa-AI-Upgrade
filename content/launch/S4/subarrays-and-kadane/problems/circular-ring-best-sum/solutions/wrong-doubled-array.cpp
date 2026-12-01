#include <bits/stdc++.h>
using namespace std;

// Bug: writes the ring out twice (v[0..n-1] then v[0..n-1] again) and runs plain Kadane on the
// 2n numbers, but never limits the block to n shops. When most shops gain, the block runs
// around the ring more than once and counts some shops twice.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> v(2 * n);
    for (int i = 0; i < n; i++) {
        cin >> v[i];
        v[i + n] = v[i];
    }
    long long cur = v[0], best = v[0];
    for (int i = 1; i < 2 * n; i++) {
        cur = std::max(v[i], cur + v[i]);
        best = std::max(best, cur);
    }
    cout << best << '\n';
    return 0;
}
