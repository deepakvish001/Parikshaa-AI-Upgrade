#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int cmp_key(const void* p, const void* q) {
    long long x = *(const long long*)p, y = *(const long long*)q;
    return x < y ? -1 : x > y;
}
/* Returns how many stretches of s can be erased. */
long long count_erasable(const char* s, int m) {
    int n = (int)strlen(s);
    long long* keys = (long long*)malloc((n + 1) * sizeof(long long));
    int sign = 1, shift = 0;
    keys[0] = 1;
    for (int i = 0; i < n; i++) {
        if (s[i] == 'R') shift = (shift + sign + m) % m;
        sign = -sign;
        keys[i + 1] = 2LL * shift + (sign > 0 ? 1 : 0);
    }
    qsort(keys, n + 1, sizeof(long long), cmp_key);
    long long total = 0, run = 0;
    for (int i = 0; i <= n; i++) {
        if (i > 0 && keys[i] == keys[i - 1]) run++;
        else run = 0;
        total += run;
    }
    free(keys);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char* s = (char*)malloc(n + 2);
    scanf("%s", s);
    printf("%lld\n", count_erasable(s, m));
    free(s);
    return 0;
}
