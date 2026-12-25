#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns 1 and writes the total, or 0 when the last island cannot be reached. */
int most_pearls(int n, const long long* pearl, long long* total) {
    static long long best[100000];
    static char ok[100000];
    best[0] = pearl[0];
    ok[0] = 1;
    for (int i = 1; i < n; i++) {
        ok[i] = 0;
        for (int step = 2; step <= 3; step++) {
            int j = i - step;
            if (j >= 0 && ok[j] && (!ok[i] || best[j] + pearl[i] > best[i])) {
                best[i] = best[j] + pearl[i];
                ok[i] = 1;
            }
        }
    }
    *total = ok[n - 1] ? best[n - 1] : 0;
    return ok[n - 1];
}

int main(void) {
    int n;
    static long long pearl[100000];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &pearl[i]);
    long long total;
    if (most_pearls(n, pearl, &total)) printf("%lld\n", total);
    else printf("NO\n");
    return 0;
}
