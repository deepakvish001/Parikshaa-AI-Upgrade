#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int compare_keys(const void *a, const void *b) {
    long long u = *(const long long *)a, v = *(const long long *)b;
    return (u > v) - (u < v);
}

long long count_stretches(const char *s, int x, int y, int z) {
    int n = strlen(s);
    long long *keys = malloc(sizeof(long long) * (n + 1));
    long long buys = 0, sells = 0, refunds = 0, total = 0, run = 1;
    keys[0] = 0;
    for (int i = 0; i < n; i++) {
        if (s[i] == 'B') buys++;
        else if (s[i] == 'S') sells++;
        else refunds++;
        keys[i + 1] = (y * buys - x * sells) * 1000000007LL + (z * sells - y * refunds);
    }
    qsort(keys, n + 1, sizeof(long long), compare_keys);
    for (int i = 1; i <= n; i++) {
        if (keys[i] == keys[i - 1]) {
            total += run;
            run++;
        } else {
            run = 1;
        }
    }
    free(keys);
    return total;
}

int main(void) {
    static char s[200005];
    int x, y, z;
    if (scanf("%d %d %d %200000s", &x, &y, &z, s) != 4) return 0;
    printf("%lld\n", count_stretches(s, x, y, z));
    return 0;
}
