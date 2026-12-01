#include <bits/stdc++.h>
using namespace std;

// Correct, but slow: every best[i] scans all k stalls before it, O(n * k).
long long bestWalk(const vector<int>& a, int k, long long c) {
    int n = a.size();
    vector<long long> best(n);
    long long ans = LLONG_MIN;
    for (int i = 0; i < n; i++) {
        long long carry = 0;
        for (int j = max(0, i - k); j < i; j++) carry = max(carry, best[j] - c * (i - j));
        best[i] = a[i] + carry;
        ans = max(ans, best[i]);
    }
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long c;
    cin >> n >> k >> c;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    cout << bestWalk(a, k, c) << '\n';
    return 0;
}
