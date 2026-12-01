#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    sort(a.begin(), a.end());   // stick lengths, shortest first
    vector<pair<long long, int>> qs(q);   // (limit, customer index)
    for (int k = 0; k < q; k++) {
        cin >> qs[k].first;
        qs[k].second = k;
    }
    sort(qs.begin(), qs.end());   // customers by limit, smallest first
    vector<long long> ans(q, 0);
    long long best = 0;   // the largest perimeter using only the sticks a[0..j-1]
    int j = 0;            // a[0..j-1] are the sticks that fit under the current limit
    for (auto &[x, k] : qs) {
        while (j < n && a[j] <= x) {
            // a[j] is the longest stick so far; its best partners are its 2 neighbours below
            if (j >= 2 && a[j - 2] + a[j - 1] > a[j]) best = a[j - 2] + a[j - 1] + a[j];
            j++;   // viz: add
        }
        ans[k] = best;   // viz: answer
    }
    string out;
    for (int k = 0; k < q; k++) {
        out += to_string(ans[k]);
        out += '\n';
    }
    cout << out;
    return 0;
}
