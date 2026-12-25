#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) { long long a = *(const long long*)x, b = *(const long long*)y; return (a > b) - (a < b); }
/* Returns the number of fair stretches. */
long long quota_stretches(int n, int p, int q, int r, const char* queue) {
    long long* keys = (long long*)malloc((n + 1) * sizeof(long long));
    long long x = 0, y = 0, fair = 0, run = 0;
    keys[0] = 0;
    for (int i = 0; i < n; i++) {
        if (queue[i] == 'S') { x += q; y += r; }
        else if (queue[i] == 'A') x -= p;
        else y -= p;
        keys[i + 1] = x * 40000000LL + y;
    }
    qsort(keys, n + 1, sizeof(long long), by_value);
    for (int i = 1; i <= n; i++) {
        run = keys[i] == keys[i - 1] ? run + 1 : 0;
        fair += run;
    }
    free(keys);
    return fair;
}

int main(void) {
    int n, p, q, r;
    if (scanf("%d %d %d %d", &n, &p, &q, &r) != 4) return 0;
    char* queue = (char*)malloc(n + 2);
    scanf("%s", queue);
    printf("%lld\n", quota_stretches(n, p, q, r, queue));
    free(queue);
    return 0;
}
