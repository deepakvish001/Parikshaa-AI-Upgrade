#include <bits/stdc++.h>
using namespace std;

// Slow idea (right answers, too slow): from every start, add up to k stops one by one.
// n * k steps: 5 * 10^9 for n = 10^5 and k = 5 * 10^4.
long long bestStretch(const vector<int>& a, int k) {
    int n = a.size();
    long long best = LLONG_MIN;
    for (int start = 0; start < n; start++) {
        long long total = 0;
        int at = start;
        for (int len = 1; len <= k; len++) {
            total += a[at];
            if (++at == n) at = 0;
            if (total > best) best = total;
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << bestStretch(a, k) << '\n';
    return 0;
}
