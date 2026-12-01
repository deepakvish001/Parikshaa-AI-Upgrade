#include <bits/stdc++.h>
using namespace std;

// Bug: no special case for k = 0. Then want = vals[i] itself, j stops on the same run, and the
// program adds cnts[i] * cnts[i]: it pairs every student with itself and counts each pair twice.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> h(n);
    for (auto &x : h) cin >> x;
    sort(h.begin(), h.end());
    vector<long long> vals, cnts;
    for (long long x : h) {
        if (!vals.empty() && vals.back() == x) cnts.back()++;
        else { vals.push_back(x); cnts.push_back(1); }
    }
    int m = vals.size();
    long long ans = 0;
    int j = 0;
    for (int i = 0; i < m; i++) {
        long long want = vals[i] + k;
        while (j < m && vals[j] < want) j++;
        if (j < m && vals[j] == want) ans += cnts[i] * cnts[j];
    }
    cout << ans << "\n";
    return 0;
}
