#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no built-in hash set: pack every full window into a 64-bit key, sort the keys, and count
   the groups of equal keys that have 2 or more members. */
static int cmp(const void *p, const void *q) {
    unsigned long long x = *(const unsigned long long *)p, y = *(const unsigned long long *)q;
    return (x > y) - (x < y);
}

int main(void) {
    int n, L;
    if (scanf("%d %d", &n, &L) != 2) return 0;
    char *s = malloc((size_t)n + 2);
    scanf("%s", s);
    unsigned long long mask = (1ULL << (2 * L)) - 1, key = 0;
    unsigned long long *keys = malloc(sizeof(unsigned long long) * (size_t)(n + 1));
    int k = 0;
    for (int i = 0; i < n; i++) {
        char c = s[i];
        unsigned long long code = c == 'S' ? 0 : c == 'R' ? 1 : c == 'G' ? 2 : 3;
        key = ((key << 2) | code) & mask;
        if (i >= L - 1) keys[k++] = key;
    }
    qsort(keys, (size_t)k, sizeof(unsigned long long), cmp);
    long long answer = 0;
    for (int i = 0; i < k;) {
        int j = i;
        while (j < k && keys[j] == keys[i]) j++;
        if (j - i >= 2) answer++;
        i = j;
    }
    printf("%lld\n", answer);
    free(keys);
    free(s);
    return 0;
}
