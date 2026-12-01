#include <stdio.h>

/* Every pair i < j once; strictly greater, so equal tokens are not out of order. */
int main(void) {
    static int a[3000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    long long total = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (a[i] > a[j]) total++;
    printf("%lld\n", total);
    return 0;
}
