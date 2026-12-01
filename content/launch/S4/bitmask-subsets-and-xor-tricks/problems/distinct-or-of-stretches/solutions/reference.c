#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Reads the next non-negative integer from stdin; the input can be about 830 KB. */
static int read_int(void) {
    int c = getchar();
    while (c != EOF && (c < '0' || c > '9')) c = getchar();
    int x = 0;
    while (c >= '0' && c <= '9') {
        x = x * 10 + (c - '0');
        c = getchar();
    }
    return x;
}

/* Sorts m values below 2^30 with 2 passes of a radix sort on 15 bits each. */
static void radix_sort(int *v, size_t m) {
    int *tmp = malloc(sizeof(int) * (m ? m : 1));
    size_t *cnt = malloc(sizeof(size_t) * 32768);
    for (int shift = 0; shift < 30; shift += 15) {
        memset(cnt, 0, sizeof(size_t) * 32768);
        for (size_t k = 0; k < m; k++) cnt[(v[k] >> shift) & 32767]++;
        size_t sum = 0;
        for (int d = 0; d < 32768; d++) { size_t c = cnt[d]; cnt[d] = sum; sum += c; }
        for (size_t k = 0; k < m; k++) tmp[cnt[(v[k] >> shift) & 32767]++] = v[k];
        memcpy(v, tmp, sizeof(int) * m);
    }
    free(cnt);
    free(tmp);
}

int main(void) {
    int n = read_int();
    if (n <= 0) return 0;
    int *all = malloc(sizeof(int) * (size_t)n * 31);   /* every OR found, at most 31 new per day */
    size_t total = 0;
    int cur[31], nxt[31], curLen = 0;
    for (int r = 0; r < n; r++) {
        int v = read_int();
        int nxtLen = 0;
        nxt[nxtLen++] = v;
        all[total++] = v;
        for (int k = 0; k < curLen; k++) {
            int y = cur[k] | v;
            if (y == nxt[nxtLen - 1]) continue;
            nxt[nxtLen++] = y;
            if (y != cur[k]) all[total++] = y;   /* y == cur[k] is already in all */
        }
        memcpy(cur, nxt, sizeof(int) * (size_t)nxtLen);
        curLen = nxtLen;
    }
    radix_sort(all, total);
    long long different = 0;
    for (size_t k = 0; k < total; k++)
        if (k == 0 || all[k] != all[k - 1]) different++;
    printf("%lld\n", different);
    free(all);
    return 0;
}
