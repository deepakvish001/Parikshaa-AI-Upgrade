#include <bits/stdc++.h>
using namespace std;

// Bug: accepts a + b >= c, so 3 sticks that lie flat on 1 line (a + b = c, area 0) count as a frame.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    sort(a.begin(), a.end());
    vector<pair<long long, int>> qs(q);
    for (int k = 0; k < q; k++) {
        cin >> qs[k].first;
        qs[k].second = k;
    }
    sort(qs.begin(), qs.end());
    vector<long long> ans(q, 0);
    long long best = 0;
    int j = 0;
    for (auto &[x, k] : qs) {
        while (j < n && a[j] <= x) {
            if (j >= 2 && a[j - 2] + a[j - 1] >= a[j]) best = a[j - 2] + a[j - 1] + a[j];
            j++;
        }
        ans[k] = best;
    }
    string out;
    for (int k = 0; k < q; k++) {
        out += to_string(ans[k]);
        out += '\n';
    }
    cout << out;
    return 0;
}
