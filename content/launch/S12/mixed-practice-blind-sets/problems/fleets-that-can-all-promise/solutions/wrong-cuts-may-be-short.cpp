#include <bits/stdc++.h>
using namespace std;

static bool keeps(const vector<int>& a, int k, int low, int x) {
    int n = a.size(), size = 2 * n + 1;
    vector<int> prefix(n + 1, 0), tree(size + 1, -1), dp(n + 1, -1);
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + (a[i] >= x ? 1 : -1);
    dp[0] = 0;
    for (int i = low; i <= n; i++) {
        int j = i - low + 1 < i ? i - low + 1 : i - low;
        if (dp[j] >= 0)
            for (int at = prefix[j] + n + 1; at <= size; at += at & -at) tree[at] = std::max(tree[at], dp[j]);
        int found = -1;
        for (int at = prefix[i] + n + 1; at > 0; at &= at - 1) found = std::max(found, tree[at]);
        if (found >= 0) dp[i] = found + 1;
    }
    return dp[n] >= k;
}

// a holds the powers. Return the largest promise, or -1.
int bestPromise(int n, int k, int low, const vector<int>& a) {
    if ((long long)k * low > n) return -1;
    vector<int> values = a;
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    int left = 0, right = (int)values.size() - 1;
    while (left < right) {
        int mid = (left + right + 1) / 2;  // viz: mid
        if (keeps(a, k, low, values[mid])) left = mid;  // viz: up
        else right = mid - 1;  // viz: down
    }
    return values[left];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, low;
    cin >> n >> k >> low;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << bestPromise(n, k, low, a) << '\n';
    return 0;
}
