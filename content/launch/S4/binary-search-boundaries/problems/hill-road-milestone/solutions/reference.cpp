#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    // The top p: the first index i in 0..n-2 with h[i] > h[i + 1] (the path goes down right after i).
    // The test is false before the top and true from the top on. If it is never true, p = n - 1.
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
    long long top = h[p];   // viz: top
    string out;
    while (q--) {
        long long x;
        cin >> x;
        if (x > top) {   // higher than the top: on no board
            out += "-1\n";
            continue;
        }
        vector<int> res;
        // The rising side h[0..p] goes up: the plain search template.
        lo = 0;
        hi = p;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (h[mid] == x) {
                res.push_back(mid + 1);   // viz: rise
                break;
            }
            if (h[mid] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        // The falling side h[p+1..n-1] goes down: the same template with the comparison turned round.
        lo = p + 1;
        hi = n - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (h[mid] == x) {
                res.push_back(mid + 1);   // viz: fall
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
        out += '\n';   // viz: answer
    }
    cout << out;
    return 0;
}
