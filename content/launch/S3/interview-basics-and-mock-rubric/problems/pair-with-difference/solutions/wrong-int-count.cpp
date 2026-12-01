#include <bits/stdc++.h>
using namespace std;

// Bug: the method is right, but the answer is kept in int. With 80000 equal
// balances and k = 0 there are 3199960000 pairs, more than 2147483647, and the
// stored count wraps to a negative number.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    sort(a.begin(), a.end());
    vector<long long> vals, cnts;
    for (long long x : a) {
        if (!vals.empty() && vals.back() == x) cnts.back()++;
        else {
            vals.push_back(x);
            cnts.push_back(1);
        }
    }
    int ans = 0;
    size_t j = 0;
    for (size_t i = 0; i < vals.size(); i++) {
        long long c = cnts[i];
        if (k == 0) {
            ans = (int)(ans + c * (c - 1) / 2);
        } else {
            long long target = vals[i] + k;
            while (j < vals.size() && vals[j] < target) j++;
            if (j < vals.size() && vals[j] == target) ans = (int)(ans + c * cnts[j]);
        }
    }
    cout << ans << "\n";
    return 0;
}
