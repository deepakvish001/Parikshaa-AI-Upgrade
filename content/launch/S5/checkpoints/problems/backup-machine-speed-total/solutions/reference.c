#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_key(const void* p, const void* q) {
    long long a = *(const long long*)p, b = *(const long long*)q;
    return (a > b) - (a < b);
}

/* Return the sum of backup speeds over all blocks. */
long long backup_total(int n, const int* speed) {
    int* left = (int*)malloc((n + 2) * sizeof(int));
    int* right = (int*)malloc((n + 2) * sizeof(int));
    long long* order = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n + 2; i++) {
        left[i] = i - 1;
        right[i] = i + 1;
    }
    for (int i = 1; i <= n; i++) order[i - 1] = speed[i - 1] * 1000000LL + i;
    qsort(order, n, sizeof(long long), by_key);
    long long total = 0;
    for (int k = 0; k < n; k++) {
        int x = (int)((order[k] - 1) % 1000000) + 1;
        int a = left[x], b = right[x];
        long long blocks = 0;
        if (a >= 1) blocks += (long long)(a - left[a]) * (b - x);
        if (b <= n) blocks += (long long)(right[b] - b) * (x - a);
        total += blocks * speed[x - 1];
        right[a] = b;
        left[b] = a;
    }
    free(left);
    free(right);
    free(order);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* speed = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &speed[i]);
    printf("%lld\n", backup_total(n, speed));
    free(speed);
    return 0;
}
