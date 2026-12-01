#include <bits/stdc++.h>
using namespace std;

// Correct but slow: checks every pair, about n^2 / 2 pairs.
// For n = 2 * 10^5 that is 2 * 10^10 checks, far more than 1 second.
long long countDropPairs(const vector<long long>& a, long long k) {
    int n = a.size();
    long long count = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (a[i] - a[j] > k) count++;
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << countDropPairs(a, k) << "\n";
    return 0;
}
