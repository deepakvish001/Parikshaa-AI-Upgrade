#include <bits/stdc++.h>
using namespace std;

// Return the three 1-based starting plots.
array<int, 3> bestBlocks(const vector<int>& a, int k) {
    int n = a.size(), m = n - k + 1;
    vector<long long> w(m, 0);
    for (int i = 0; i < k; i++) w[0] += a[i];
    for (int i = 1; i < m; i++) w[i] = w[i - 1] + a[i + k - 1] - a[i - 1];
    vector<int> left(m, 0), right(m, m - 1);
    for (int i = 1; i < m; i++) left[i] = w[i] > w[left[i - 1]] ? i : left[i - 1];
    for (int i = m - 2; i >= 0; i--) right[i] = w[i] >= w[right[i + 1]] ? i : right[i + 1];
    long long top = -1;
    array<int, 3> ans = {1, 1, 1};
    for (int mid = k; mid < m - k; mid++) {
        int x = left[mid - k], y = right[mid + k];
        long long total = w[x] + w[mid] + w[y];  // viz: mid
        if (total > top) {
            top = total;
            ans = {x + 1, mid + 1, y + 1};
        }
    }
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    array<int, 3> ans = bestBlocks(a, k);
    cout << ans[0] << ' ' << ans[1] << ' ' << ans[2] << '\n';
    return 0;
}
