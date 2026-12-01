#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> a(n);   // joining days, non-decreasing
    for (auto &v : a) cin >> v;
    long long cnt = 0;   // up to n(n - 1) / 2, about 2 * 10^10: 64-bit
    for (int i = 0; i < n; i++) {
        long long need = a[i] + d;   // a junior of student i joined on day need or later
        // j = the first index after i with a[j] >= need (first true; n when there is none)
        int lo = i + 1, hi = n - 1, j = n;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] >= need) { j = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        cnt += n - j;   // viz: pairs
    }
    cout << cnt << "\n";
    return 0;
}
