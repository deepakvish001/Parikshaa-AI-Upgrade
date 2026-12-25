#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int taller_first(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x < y) - (x > y);
}

/* heaps: mangoes in each heap. Returns the most money for exactly k sales. */
long long most_money(int* heaps, int n, long long k) {
    qsort(heaps, n, sizeof(int), taller_first);
    long long money = 0;
    for (int i = 0; i < n; i++) {
        long long count = i + 1, high = heaps[i], low = i + 1 < n ? heaps[i + 1] : 0;
        long long block = count * (high - low);
        if (block <= k) {
            money += block * (high + low + 1) / 2;
            k -= block;
        } else {
            long long full = k / count, rest = k % count;
            money += count * full * (2 * high - full + 1) / 2 + rest * (high - full);
            break;
        }
    }
    return money;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    int* heaps = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &heaps[i]);
    printf("%lld\n", most_money(heaps, n, k));
    free(heaps);
    return 0;
}
