#include <stdio.h>

static long long a[300000];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k;
        scanf("%d %d", &n, &k);
        for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
        int cnt = 0;
        long long ans = 0;
        for (int j = 0; j < n - 1; j++) {
            if (a[j] >= 2 * a[j + 1]) cnt++;                       /* night j enters */
            if (j >= k && a[j - k] >= 2 * a[j - k + 1]) cnt--;     /* night j - k leaves */
            if (j >= k - 1 && cnt == 0) ans++;
        }
        printf("%lld\n", ans);
    }
    return 0;
}
