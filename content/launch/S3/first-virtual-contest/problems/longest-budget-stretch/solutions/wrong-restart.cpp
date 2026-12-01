#include <bits/stdc++.h>
using namespace std;

// Bug: when the sum passes B it throws the whole window away and starts a new one at the
// current video, instead of dropping videos from the left only until the sum fits again.
int main() {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        long long B;
        if (scanf("%d %lld", &n, &B) != 2) return 0;
        vector<long long> a(n);
        for (auto& x : a)
            if (scanf("%lld", &x) != 1) return 0;
        int left = 0, best = 0, cnt = 0;
        long long s = 0;
        for (int right = 0; right < n; right++) {
            s += a[right];
            if (s > B) {
                left = right;
                s = a[right];
                if (s > B) {
                    left = right + 1;
                    s = 0;
                }
            }
            int length = right - left + 1;
            if (length > best) {
                best = length;
                cnt = 1;
            } else if (length == best && length > 0) {
                cnt++;
            }
        }
        printf("%d %d\n", best, cnt);
    }
    return 0;
}
