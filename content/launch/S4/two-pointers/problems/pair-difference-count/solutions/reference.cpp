#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> h(n);
    for (auto &x : h) cin >> x;
    sort(h.begin(), h.end());
    // runs of equal heights: vals[t] is a height, cnts[t] how many students have it
    vector<long long> vals, cnts;
    for (long long x : h) {
        if (!vals.empty() && vals.back() == x) cnts.back()++;
        else { vals.push_back(x); cnts.push_back(1); }
    }
    int m = vals.size();
    long long ans = 0;
    if (k == 0) {
        // same height: any 2 of the c students of a run make a pair
        for (long long c : cnts) ans += c * (c - 1) / 2;
    } else {
        int j = 0;
        for (int i = 0; i < m; i++) {
            long long want = vals[i] + k;
            while (j < m && vals[j] < want) j++;
            long long here = (j < m && vals[j] == want) ? cnts[j] : 0;
            ans += cnts[i] * here;   // viz: look
        }
    }
    cout << ans << "\n";
    return 0;
}
