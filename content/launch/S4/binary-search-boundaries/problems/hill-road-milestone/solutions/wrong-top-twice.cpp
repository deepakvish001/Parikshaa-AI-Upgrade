#include <bits/stdc++.h>
using namespace std;

// Bug: lets both sides own the top. It searches h[0..p] and then h[p..n-1], so asking for the
// height of the top prints its board twice ("4 4") instead of once.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    int lo = 0, hi = n - 2, p = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (h[mid] > h[mid + 1]) {
            p = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    string out;
    while (q--) {
        long long x;
        cin >> x;
        vector<int> res;
        lo = 0;
        hi = p;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (h[mid] == x) {
                res.push_back(mid + 1);
                break;
            }
            if (h[mid] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        lo = p;
        hi = n - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (h[mid] == x) {
                res.push_back(mid + 1);
                break;
            }
            if (h[mid] > x) lo = mid + 1;
            else hi = mid - 1;
        }
        if (res.empty()) out += "-1";
        for (size_t j = 0; j < res.size(); j++) {
            if (j) out += ' ';
            out += to_string(res[j]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
