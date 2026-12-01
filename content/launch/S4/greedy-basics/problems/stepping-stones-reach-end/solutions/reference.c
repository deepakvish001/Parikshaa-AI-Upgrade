#include <stdio.h>

static long long a[200001];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) scanf("%lld", &a[i]);
    /* reach = the farthest stone we know we can stand on. Every stone up to reach is reachable too. */
    long long reach = 1;
    for (int i = 1; i <= reach && reach < n; i++) {
        long long far = i + a[i];
        if (far > reach) reach = far;
    }
    if (reach >= n) printf("YES\n");
    else printf("%lld\n", reach);
    return 0;
}
