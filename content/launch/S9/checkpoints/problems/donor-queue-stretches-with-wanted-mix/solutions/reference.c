#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long a, b; } Key;
static int by_key(const void* p, const void* q) {
    const Key* x = p;
    const Key* y = q;
    if (x->a != y->a) return x->a < y->a ? -1 : 1;
    return x->b < y->b ? -1 : x->b > y->b;
}

long long wanted_stretches(const char* s, int n, long long x, long long y, long long z) {
    long long w[3] = {x, y, z};
    int r = 0;
    while (w[r] == 0) r++;
    int g = r == 0 ? 1 : 0, h = r == 2 ? 1 : 2;
    long long count[3] = {0, 0, 0};
    Key* keys = (Key*)malloc((n + 1) * sizeof(Key));
    keys[0].a = keys[0].b = 0;
    for (int i = 0; i < n; i++) {
        count[s[i] == 'O' ? 0 : s[i] == 'A' ? 1 : 2]++;
        keys[i + 1].a = count[g] * w[r] - count[r] * w[g];
        keys[i + 1].b = count[h] * w[r] - count[r] * w[h];
    }
    qsort(keys, n + 1, sizeof(Key), by_key);
    long long total = 0, same = 0;
    for (int i = 1; i <= n; i++) {
        same = by_key(&keys[i], &keys[i - 1]) == 0 ? same + 1 : 0;
        total += same;
    }
    free(keys);
    return total;
}

int main(void) {
    int n;
    long long x, y, z;
    if (scanf("%d %lld %lld %lld", &n, &x, &y, &z) != 4) return 0;
    char* s = (char*)malloc(n + 1);
    scanf("%s", s);
    printf("%lld\n", wanted_stretches(s, n, x, y, z));
    free(s);
    return 0;
}
