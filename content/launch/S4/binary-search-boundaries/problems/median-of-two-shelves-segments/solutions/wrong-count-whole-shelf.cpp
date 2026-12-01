#include <bits/stdc++.h>
using namespace std;

// first index in v[lo..hi] with v[idx] >= x, or hi + 1 when there is none (first true)
int firstAtLeast(const vector<int>& v, int lo, int hi, int x) {
    int ans = hi + 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (v[mid] >= x) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return ans;
}

// first index in v[lo..hi] with v[idx] > x, or hi + 1 when there is none (first true)
int firstAbove(const vector<int>& v, int lo, int hi, int x) {
    int ans = hi + 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (v[mid] > x) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> A(n), B(m);
    for (auto& x : A) cin >> x;
    for (auto& x : B) cin >> x;
    string out;
    for (int t = 0; t < q; t++) {
        int l1, r1, l2, r2;
        cin >> l1 >> r1 >> l2 >> r2;
        int s1 = l1 - 1, s2 = l2 - 1;     // 0-based starts of the 2 stretches
        int a = r1 - l1 + 1, b = r2 - l2 + 1;
        int k = (a + b + 1) / 2;          // the lower middle is the k-th smallest
        // first true: the smallest i in [max(0, k - b), min(a, k)] with B[s2 + j - 1] <= A[s1 + i], j = k - i
        int lo = max(0, k - b);
        int hi = min(a, k) - 1;
        int ans = min(a, k);
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int j = k - mid;
            if (B[s2 + j - 1] <= A[s1 + mid]) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        int i = ans, j = k - i;
        int med = 0;
        if (i > 0) med = A[s1 + i - 1];
        if (j > 0 && B[s2 + j - 1] > med) med = B[s2 + j - 1];
        // copies of med inside each stretch: [first >= med, first > med)
        // BUG: counts the copies on the whole shelves, not only inside the 2 stretches
        int cnt = firstAbove(A, 0, n - 1, med) - firstAtLeast(A, 0, n - 1, med);
        cnt += firstAbove(B, 0, m - 1, med) - firstAtLeast(B, 0, m - 1, med);
        out += to_string(med);
        out += ' ';
        out += to_string(cnt);
        out += '\n';
    }
    cout << out;
    return 0;
}
