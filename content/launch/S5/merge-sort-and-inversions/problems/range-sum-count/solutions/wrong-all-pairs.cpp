#include <bits/stdc++.h>
using namespace std;

// Correct but slow: checks every pair of prefix sums, about n^2 / 2 pairs.
// For n = 2 * 10^5 that is 2 * 10^10 checks, far more than 1 second.
long long countRangeSums(const vector<long long>& a, long long L, long long R) {
    int n = a.size();
    vector<long long> p(n + 1, 0);
    for (int r = 0; r < n; r++) p[r + 1] = p[r] + a[r];
    long long count = 0;
    for (int i = 0; i <= n; i++)
        for (int j = i + 1; j <= n; j++) {
            long long s = p[j] - p[i];
            if (L <= s && s <= R) count++;
        }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long L, R;
    cin >> n >> L >> R;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << countRangeSums(a, L, R) << "\n";
    return 0;
}
