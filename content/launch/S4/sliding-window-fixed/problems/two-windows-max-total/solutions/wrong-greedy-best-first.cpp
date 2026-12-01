#include <bits/stdc++.h>
using namespace std;

// Bug: greedy. It gives the single best block to the first team, then gives the second team the
// best block that does not share a day with it. The best block can sit across 2 blocks that are
// better together, and then this misses the answer.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> v(n);
    for (auto &x : v) cin >> x;
    vector<long long> w(n - k + 1, 0);
    long long cur = 0;
    for (int i = 0; i < n; i++) {
        cur += v[i];
        if (i >= k) cur -= v[i - k];
        if (i >= k - 1) w[i - k + 1] = cur;
    }
    int top = 0;
    for (int s = 1; s <= n - k; s++)
        if (w[s] > w[top]) top = s;
    long long second = 0;
    for (int s = 0; s <= n - k; s++)
        if (s + k <= top || s >= top + k) second = max(second, w[s]);
    cout << w[top] + second << '\n';
    return 0;
}
