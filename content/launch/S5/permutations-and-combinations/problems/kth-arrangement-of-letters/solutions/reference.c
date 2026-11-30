#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long fact[21];

static int cmp_char(const void *x, const void *y) {
    return *(const char *)x - *(const char *)y;
}

/* pool[0..m-1] is sorted, different letters, 1 <= k <= m!. Writes the k-th
   arrangement (1-based) in dictionary order into res[0..m-1]. pool is changed. */
void kth_arrangement(char *pool, int m, long long k, char *res) {
    if (m == 0) return;
    long long block = fact[m - 1];
    int idx = (int)((k - 1) / block);
    res[0] = pool[idx];
    memmove(pool + idx, pool + idx + 1, m - idx - 1); /* remove pool[idx], keep the order */
    kth_arrangement(pool, m - 1, k - idx * block, res + 1);
}

int main(void) {
    int t;
    char s[32], res[32];
    long long k;
    fact[0] = 1;
    for (int i = 1; i <= 20; i++) fact[i] = fact[i - 1] * i;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%31s %lld", s, &k);
        int m = strlen(s);
        qsort(s, m, 1, cmp_char);
        kth_arrangement(s, m, k, res);
        res[m] = '\0';
        puts(res);
    }
    return 0;
}
