#include <bits/stdc++.h>
using namespace std;

// Correct answers, too slow: from every start it adds videos until the sum passes B.
// When B is huge, every walk goes to the end: about n * n / 2 = 2 * 10^10 additions for n = 2 * 10^5.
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
        int best = 0, cnt = 0;
        for (int l = 0; l < n; l++) {
            long long s = 0;
            int r = l;
            while (r < n && s + a[r] <= B) s += a[r++];
            int length = r - l;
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
