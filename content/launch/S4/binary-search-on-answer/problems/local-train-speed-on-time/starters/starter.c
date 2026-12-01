#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int n;
    char hs[64];
    if (scanf("%d %63s", &n, hs) != 2) return 0;
    char *dot = strchr(hs, '.');
    *dot = '\0';
    long long h = atoll(hs) * 100 + atoll(dot + 1);   /* H in hundredths */
    long long *d = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &d[i]);
    long long ans = -1;
    /* TODO: the smallest speed whose run ends within h hundredths, or -1 */
    (void)h;
    printf("%lld\n", ans);
    free(d);
    return 0;
}
