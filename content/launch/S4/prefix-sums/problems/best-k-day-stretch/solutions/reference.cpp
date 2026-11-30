#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> p(n + 1);
    for (int i = 1; i <= n; i++) cin >> p[i];
    // Days are 1-based: pre[i] = p[1] + ... + p[i], pre[0] = 0. Up to 2 * 10^14, so long long.
    vector<long long> pre(n + 1, 0);
    for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + p[i];
    // Days s .. s + k - 1 add up to pre[s + k - 1] - pre[s - 1]. The first start is day 1.
    long long best = pre[k] - pre[0];
    int start = 1;  // viz: first
    // The last start is n - k + 1: that window ends on day n.
    for (int s = 2; s <= n - k + 1; s++) {
        long long total = pre[s + k - 1] - pre[s - 1];  // viz: window
        if (total > best) {  // strictly larger: on a tie the earlier start stays
            best = total;
            start = s;  // viz: better
        }
    }
    cout << best << " " << start << "\n";
    return 0;
}
