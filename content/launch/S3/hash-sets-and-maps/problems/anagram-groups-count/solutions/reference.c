#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no hash map in its library: sort each word's letters, then sort the keys and count runs. */
static int cmp_char(const void *a, const void *b) { return *(const char *)a - *(const char *)b; }
static int cmp_key(const void *a, const void *b) { return strcmp((const char *)a, (const char *)b); }

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char (*k)[11] = malloc(sizeof(*k) * (size_t)n);
    for (int i = 0; i < n; i++) {
        if (scanf("%10s", k[i]) != 1) return 0;
        qsort(k[i], strlen(k[i]), 1, cmp_char);
    }
    qsort(k, (size_t)n, sizeof(*k), cmp_key);
    int groups = 0, best = 0;
    for (int i = 0; i < n;) {
        int j = i;
        while (j < n && strcmp(k[j], k[i]) == 0) j++;
        groups++;
        if (j - i > best) best = j - i;
        i = j;
    }
    printf("%d %d\n", groups, best);
    free(k);
    return 0;
}
